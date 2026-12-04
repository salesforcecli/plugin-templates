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
import { Flags, loglevel, SfCommand, Ux } from '@salesforce/sf-plugins-core';
import { ComputeAppOptions, CreateOutput, TemplateType } from '@salesforce/templates';
import { Messages } from '@salesforce/core';
import { outputDirFlag } from '../../../../utils/flags.js';
import { getCustomTemplates, runGenerator } from '../../../../utils/templateCommand.js';

Messages.importMessagesDirectoryFromMetaUrl(import.meta.url);
const messages = Messages.loadMessages('@salesforce/plugin-templates', 'compute');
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
    'output-dir': outputDirFlag,
    loglevel,
  };

  public async run(): Promise<CreateOutput> {
    const { flags } = await this.parse(Compute);

    const flagsAsOptions: ComputeAppOptions = {
      appname: flags.name,
      computeLanguage: flags['compute-language'],
      outputdir: flags['output-dir'],
    };

    if (flags['compute-contact-email']) {
      flagsAsOptions.computeContactEmail = flags['compute-contact-email'];
    }

    return runGenerator({
      templateType: TemplateType.ComputeApp,
      opts: flagsAsOptions,
      ux: new Ux({ jsonEnabled: this.jsonEnabled() }),
      templates: getCustomTemplates(this.configAggregator),
    });
  }
}
