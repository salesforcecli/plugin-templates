# summary

Generate a Salesforce DX project.

# description

A Salesforce DX project has a specific structure and a configuration file (sfdx-project.json) that identifies the directory as a Salesforce DX project. This command generates the necessary configuration files and directories to get you started.

By default, the generated sfdx-project.json file sets the sourceApiVersion property to the default API version currently used by Salesforce CLI. To specify a different version, set the apiVersion configuration variable. For example: "sf config set apiVersion=57.0 --global".

# examples

- Generate a project called "mywork":

  <%= config.bin %> <%= command.id %> --name mywork

- Similar to previous example, but generate the files in a directory called "myapp":

  <%= config.bin %> <%= command.id %> --name mywork --default-package-dir myapp

- Similar to prevoius example, but also generate a default package.xml manifest file:

  <%= config.bin %> <%= command.id %> --name mywork --default-package-dir myapp --manifest

- Generate a project with the minimum files and directories:

  <%= config.bin %> <%= command.id %> --name mywork --template empty

- Generate a project in which the Lightning Web Components use TypeScript rather than the default JavaScript:

  <%= config.bin %> <%= command.id %> --name mywork --lwc-language typescript

- Generate a project that contains a Node.js compute app called "mycompute":

  <%= config.bin %> <%= command.id %> --name mycompute --template compute --compute-language node

- Generate a project that contains a Python compute app and its External Client App metadata:

  <%= config.bin %> <%= command.id %> --name mycompute --template compute --compute-language python --compute-contact-email dev@example.com

# flags.name.summary

Name of the generated project.

# flags.name.description

Generates a project directory with this name; any valid directory name is accepted. Also sets the "name" property in the sfdx-project.json file to this name.

# flags.template.summary

Template to use for project creation.

# flags.template.description

The template determines the sample configuration files and directories that this command generates. For example, the empty template provides these files and directory to get you started.

- .forceignore
- config/project-scratch-def.json
- sfdx-project.json
- package.json
- force-app (basic source directory structure)

The standard template provides a complete force-app directory structure so you know where to put your source. It also provides additional files and scripts, especially useful when using Salesforce Extensions for VS Code. For example:

- .gitignore: Use Git for version control.
- .prettierrc and .prettierignore: Use Prettier to format your Aura components.
- .vscode/extensions.json: When launched, Visual Studio Code, prompts you to install the recommended extensions for your project.
- .vscode/launch.json: Configures Replay Debugger.
- .vscode/settings.json: Additional configuration settings.

The analytics template provides similar files and the force-app/main/default/waveTemplates directory.

The reactinternalapp and reactexternalapp templates provide React-based project scaffolding for internal and external UI bundle use cases.

The angularinternalapp and angularexternalapp templates provide Angular-based project scaffolding for internal and external UI bundle use cases.

The vueinternalapp and vueexternalapp templates provide Vue-based project scaffolding for internal and external UI bundle use cases.

The agent template provides project scaffolding for building Agentforce agents and includes a sample agent called Local Info Agent.

The compute template provides a project that contains a starter compute app, named after the project, that runs on Elastic Compute. You must also specify the language of the app with --compute-language. To also generate the External Client App metadata that the app needs, specify --compute-contact-email.

# flags.namespace.summary

Namespace associated with this project and any connected scratch orgs.

# flags.api-version.summary

Will set this version as sourceApiVersion in the sfdx-project.json file

# flags.default-package-dir.summary

Default package directory name.

# flags.default-package-dir.description

Metadata items such as classes and Lightning bundles are placed inside this folder.

# flags.manifest.summary

Generate a manifest (package.xml) for change-set based development.

# flags.manifest.description

Generates a default manifest (package.xml) for fetching Apex, Visualforce, Lightning components, and static resources.

# flags.login-url.summary

Salesforce instance login URL.

# flags.login-url.description

Normally defaults to https://login.salesforce.com.

# flags.lwc-language.summary

Language of the Lightning Web Components. If not specified, "javascript" is used.

# flags.lwc-language.description

When set to `'typescript'`, generates TypeScript configuration files (tsconfig.json, package.json with TypeScript dependencies, and TypeScript-aware ESLint config). When you deploy the TypeScript-based Lightning Web Components, the TypeScript files are first compiled locally for validation and then the `.ts` files are deployed to your org for server-side type stripping.

# flags.compute-language.summary

Language of the compute app. Required when you specify the compute template.

# flags.compute-language.description

Choose "node" for a Node.js app or "python" for a Python app. This flag is valid only with the compute template and has no default value.

# flags.compute-contact-email.summary

Contact email for the External Client App of the compute app. Valid only with the compute template.

# flags.compute-contact-email.description

When you specify this flag, the project also contains the External Client App metadata files that the compute app needs to call back into your org, with this email as the contact. Without it, those files aren't generated.

# ComputeLanguageRequiresComputeTemplate

--compute-language is valid only with --template compute.
