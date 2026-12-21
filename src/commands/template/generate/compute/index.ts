/*
 * Copyright 2025, Salesforce, Inc.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
import path from 'node:path';
import { Flags, loglevel, SfCommand, Ux } from '@salesforce/sf-plugins-core';
import { ComputeAppOptions, CreateOutput, TemplateType } from '@salesforce/templates';
import { Messages, SfProject } from '@salesforce/core';
import { getCustomTemplates, runGenerator } from '../../../../utils/templateCommand.js';

Messages.importMessagesDirectoryFromMetaUrl(import.meta.url);
const messages = Messages.loadMessages('@salesforce/plugin-templates', 'compute');

export const COMPUTE_APPS_DIR = 'computeApps';

export default class Compute extends SfCommand<CreateOutput> {
  public static readonly summary = messages.getMessage('summary');
  public static readonly description = messages.getMessage('description');
  public static readonly examples = messages.getMessages('examples');
  public static readonly flags = {
    name: Flags.string({
      char: 'n',
      summary: messages.getMessage('flags.name.summary'),
      description: messages.getMessage('flags.name.description'),
      required: true,
    }),
    'compute-language': Flags.option({
      summary: messages.getMessage('flags.compute-language.summary'),
      description: messages.getMessage('flags.compute-language.description'),
      options: ['node', 'python'] as const,
      required: true,
    })(),
    'compute-contact-email': Flags.string({
      summary: messages.getMessage('flags.compute-contact-email.summary'),
      description: messages.getMessage('flags.compute-contact-email.description'),
    }),
    'output-dir': Flags.string({
      char: 'd',
      summary: messages.getMessage('flags.output-dir.summary'),
      description: messages.getMessage('flags.output-dir.description'),
      deprecateAliases: true,
      aliases: ['outputdir'],
    }),
    loglevel,
  };

  /**
   * Compute apps, and the External Client App files next to them, belong in a "computeApps" folder of the
   * default package directory. Returns that folder when run inside a project, or the current directory when
   * already in a "computeApps" folder or outside a project.
   */
  private static async getDefaultOutputDir(): Promise<string> {
    if (path.basename(process.cwd()) === COMPUTE_APPS_DIR) {
      return '.';
    }
    try {
      const project = await SfProject.resolve();
      return path.join(project.getPath(), project.getDefaultPackage().path, 'main', 'default', COMPUTE_APPS_DIR);
    } catch {
      return '.';
    }
  }

  public async run(): Promise<CreateOutput> {
    const { flags } = await this.parse(Compute);
    const { 'compute-contact-email': computeContactEmail } = flags;

    const flagsAsOptions: ComputeAppOptions = {
      appname: flags.name,
      computeLanguage: flags['compute-language'],
      outputdir: flags['output-dir'] ?? (await Compute.getDefaultOutputDir()),
      ...(computeContactEmail && { computeContactEmail }),
    };

    return runGenerator({
      templateType: TemplateType.ComputeApp,
      opts: flagsAsOptions,
      ux: new Ux({ jsonEnabled: this.jsonEnabled() }),
      templates: getCustomTemplates(this.configAggregator),
    });
  }
}
