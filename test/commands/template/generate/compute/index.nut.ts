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
import fs from 'node:fs';
import path from 'node:path';
import { expect } from 'chai';
import { TestSession, execCmd } from '@salesforce/cli-plugins-testkit';
import assert from 'yeoman-assert';

describe('template generate compute:', () => {
  let session: TestSession;
  let appsDir: string;

  before(async () => {
    session = await TestSession.create({
      project: {},
      devhubAuthStrategy: 'NONE',
    });
    appsDir = path.join('force-app', 'main', 'default', 'computeApps');
  });
  after(async () => {
    await session?.clean();
  });

  (
    [
      { language: 'node', marker: 'package.json', absent: 'requirements.txt' },
      { language: 'python', marker: 'requirements.txt', absent: 'package.json' },
    ] as const
  ).forEach(({ language, marker, absent }) => {
    it(`should add a ${language} compute app to an existing project`, () => {
      const name = `Compute${language}App`;
      execCmd(`template generate compute --name ${name} --compute-language ${language} --output-dir ${appsDir}`, {
        ensureExitCode: 0,
      });
      const appDir = path.join(session.project.dir, appsDir, name);
      const metaPath = path.join(appDir, `${name}.computeApp-meta.xml`);
      assert.file([metaPath, path.join(appDir, 'Procfile'), path.join(appDir, marker)]);
      assert.fileContent(metaPath, name);
      assert.noFile([path.join(appDir, absent)]);
    });
  });

  it('should default to the computeApps directory of the default package directory', () => {
    const name = 'DefaultDirApp';
    execCmd(`template generate compute --name ${name} --compute-language node`, { ensureExitCode: 0 });
    assert.file([path.join(session.project.dir, appsDir, name, `${name}.computeApp-meta.xml`)]);
    assert.noFile([path.join(session.project.dir, name)]);
  });

  it('should place the External Client App files in the project when no output directory is given', () => {
    const name = 'DefaultDirEcaApp';
    execCmd(
      `template generate compute --name ${name} --compute-language node --compute-contact-email dev@example.com`,
      { ensureExitCode: 0 }
    );
    assert.file([
      path.join(session.project.dir, 'force-app', 'main', 'default', 'externalClientApps', `${name}.eca-meta.xml`),
    ]);
    assert.noFile([path.join(session.project.dir, '..', 'externalClientApps')]);
  });

  it('should create the app in the current directory when run from a computeApps directory', () => {
    const name = 'InPlaceApp';
    execCmd(`template generate compute --name ${name} --compute-language node`, {
      ensureExitCode: 0,
      cwd: path.join(session.project.dir, appsDir),
    });
    assert.file([path.join(session.project.dir, appsDir, name, `${name}.computeApp-meta.xml`)]);
  });

  it('should add the compute ignore patterns to the project .forceignore', () => {
    assert.fileContent(path.join(session.project.dir, '.forceignore'), '.tap/');
    assert.fileContent(path.join(session.project.dir, '.forceignore'), '__pycache__/');
  });

  it('should create the External Client App files when a compute contact email is given', () => {
    const name = 'ComputeEcaApp';
    execCmd(
      `template generate compute --name ${name} --compute-language node --compute-contact-email dev@example.com --output-dir ${appsDir}`,
      { ensureExitCode: 0 }
    );
    const ecaPath = path.join(
      session.project.dir,
      'force-app',
      'main',
      'default',
      'externalClientApps',
      `${name}.eca-meta.xml`
    );
    assert.file([ecaPath]);
    assert.fileContent(ecaPath, '<contactEmail>dev@example.com</contactEmail>');
  });

  it('should skip External Client App files when the compute contact email is empty', () => {
    const name = 'EmptyEmailApp';
    execCmd(`template generate compute --name ${name} --compute-language node --compute-contact-email ''`, {
      ensureExitCode: 0,
    });
    const source = path.join(session.project.dir, 'force-app', 'main', 'default');
    assert.noFile(path.join(source, 'externalClientApps', `${name}.eca-meta.xml`));
  });

  it('should not overwrite an existing compute app', () => {
    const name = 'ExistingApp';
    execCmd(`template generate compute --name ${name} --compute-language node --output-dir ${appsDir}`, {
      ensureExitCode: 0,
    });
    const stderr = execCmd(`template generate compute --name ${name} --compute-language node --output-dir ${appsDir}`)
      .shellOutput.stderr;
    expect(stderr).to.contain('already exists');
    expect(fs.existsSync(path.join(session.project.dir, appsDir, name))).to.be.true;
  });

  it('should require --compute-language', () => {
    const stderr = execCmd('template generate compute --name foo').shellOutput.stderr;
    expect(stderr).to.contain('Missing required flag compute-language');
  });

  it('should reject an unsupported language', () => {
    const stderr = execCmd('template generate compute --name foo --compute-language ruby').shellOutput.stderr;
    expect(stderr).to.contain('Expected --compute-language');
  });

  it('should reject a namespaced app name', () => {
    const stderr = execCmd('template generate compute --name ns__foo --compute-language node').shellOutput.stderr;
    expect(stderr).to.contain('2 consecutive underscores');
  });
});
