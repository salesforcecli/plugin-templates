# plugin-templates

This repository provides a series of commands, templates, and generators for various metadata types, including support for TypeScript Lightning Web Components.

[![Known Vulnerabilities](https://snyk.io/test/github/salesforcecli/plugin-templates/badge.svg)](https://snyk.io/test/github/salesforcecli/plugin-templates)
[![License](https://img.shields.io/npm/l/@salesforce/plugin-templates.svg)](https://github.com/salesforcecli/plugin-templates/blob/master/package.json)

# Getting Started

To use, install the [Salesforce CLI](https://developer.salesforce.com/tools/salesforcecli) and run the following commands.

```
Verify the CLI is installed
  $ sf (-v | --version)
Install the @salesforce/plugin-templates plugin
  $ sf plugins install @salesforce/plugin-templates
To run a command
  $ sf [command]
```

## Install

1. Clone the repository, and `cd` into it.

```sh
git clone git@github.com:salesforcecli/plugin-templates.git
```

2. Ensure you have [Yarn](https://yarnpkg.com/) installed and run the following to build:

```
yarn && yarn build
```

## Issues

Please report any issues to https://github.com/salesforcecli/plugin-templates/issues or https://github.com/forcedotcom/cli/issues.

## Contributing

If you're interested in contributing, take a look at the [CONTRIBUTING](CONTRIBUTING.md) guide.

## Pull Requests

### Committing

1. We enforce commit message format using [commitizen](https://github.com/commitizen/cz-cli). To ensure correct formatting, use our VS Code Task `Commit`. with `yarn run commit`.
1. The commit message format that we expect is: `type: commit message`. Valid types are: feat, fix, improvement, docs, style, refactor, perf, test, build, ci, chore and revert.
1. Before commit and push, Husky runs several hooks to ensure the commit message is in the correct format and that everything lints and compiles properly.

## CLA

External contributors will be required to sign a Contributor's License
Agreement. You can do so by going to https://cla.salesforce.com/sign-cla.

# Build

## Developing Plugin

To test plugin locally, use `bin/dev.js` in place of `sf`. For example:

```sh
./bin/dev.js force:apex:class:create --classname 'TestClass' --template 'DefaultApexClass' --outputdir ./testsoutput/myApex/
```

Link your plugin to Salesforce CLI:

```sh
sf plugins link .
```

Verify plugin is linked:

```sh
sf plugins
```

To test plugin locally with Salesforce CLI, add `"@salesforce/plugin-templates": "file://path/to/plugin-templates"` to the plugin's `package.json`.

## Debugging Your Plugin

We recommend using the Visual Studio Code (VS Code) IDE for your plugin development. Included in the `.vscode` directory of this plugin is a `launch.json` config file, which allows you to attach a debugger to the node process when running your commands.

To debug the `hello:org` command:

1. If you linked your plugin to the Salesforce CLI, call your command with the `dev-suspend` switch:

```sh-session
$ sf hello:org -u myOrg@example.com --dev-suspend
```

Alternatively, to call your command using the `bin/dev` script, set the `NODE_OPTIONS` environment variable to `--inspect-brk` when starting the debugger:

```sh-session
$ NODE_OPTIONS=--inspect-brk ./bin/dev.js force:apex:class:create --classname 'TestClass' --template 'DefaultApexClass' --outputdir ./testsoutput/myApex/
```

2. Set some breakpoints in your command code.
3. Click on the Debug icon in the Activity Bar on the side of VS Code to open up the Debug view.
4. In the upper left hand corner of VS Code, verify that the "Attach to Remote" launch configuration is selected.
5. Hit the green play button to the left of the "Attach to Remote" launch configuration window. The debugger should now be suspended on the first line of the program.
6. Hit the green play button at the top middle of VS Code (this play button is to the right of the play button that you clicked in step #5).

Congrats, you are debugging!

# Commands

<!-- commands -->

- [`sf template generate analytics template`](#sf-template-generate-analytics-template)
- [`sf template generate apex class`](#sf-template-generate-apex-class)
- [`sf template generate apex trigger`](#sf-template-generate-apex-trigger)
- [`sf template generate compute`](#sf-template-generate-compute)
- [`sf template generate digital-experience site`](#sf-template-generate-digital-experience-site)
- [`sf template generate flexipage`](#sf-template-generate-flexipage)
- [`sf template generate lightning-out`](#sf-template-generate-lightning-out)
- [`sf template generate lightning app`](#sf-template-generate-lightning-app)
- [`sf template generate lightning component`](#sf-template-generate-lightning-component)
- [`sf template generate lightning event`](#sf-template-generate-lightning-event)
- [`sf template generate lightning interface`](#sf-template-generate-lightning-interface)
- [`sf template generate lightning test`](#sf-template-generate-lightning-test)
- [`sf template generate project`](#sf-template-generate-project)
- [`sf template generate static-resource`](#sf-template-generate-static-resource)
- [`sf template generate ui-bundle`](#sf-template-generate-ui-bundle)
- [`sf template generate ui-embedding`](#sf-template-generate-ui-embedding)
- [`sf template generate visualforce component`](#sf-template-generate-visualforce-component)
- [`sf template generate visualforce page`](#sf-template-generate-visualforce-page)

## `sf template generate analytics template`

Generate a simple Analytics template.

```
USAGE
  $ sf template generate analytics template -n <value> [--json] [--flags-dir <value>] [-d <value>] [--api-version
  <value>]

FLAGS
  -d, --output-dir=<value>   [default: .] Directory for saving the created files.
  -n, --name=<value>         (required) Name of the Analytics template.
      --api-version=<value>  Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate a simple Analytics template.

  The metadata files associated with the Analytics template must be contained in a parent directory called
  "waveTemplates" in your package directory. Either run this command from an existing directory of this name, or use the
  --output-dir flag to generate one or point to an existing one.

ALIASES
  $ sf force analytics template create
  $ sf analytics generate template

EXAMPLES
  Generate the metadata files for a simple Analytics template file called myTemplate in the
  force-app/main/default/waveTemplates directory:

    $ sf template generate analytics template --name myTemplate --output-dir force-app/main/default/waveTemplates

FLAG DESCRIPTIONS
  -d, --output-dir=<value>  Directory for saving the created files.

    The location can be an absolute path or relative to the current working directory. The default is the current
    directory.
```

_See code: [src/commands/template/generate/analytics/template.ts](https://github.com/salesforcecli/plugin-templates/blob/57.10.5-qa.1/src/commands/template/generate/analytics/template.ts)_

## `sf template generate apex class`

Generate an Apex class.

```
USAGE
  $ sf template generate apex class -n <value> [--json] [--flags-dir <value>] [-t
    ApexException|ApexUnitTest|BasicUnitTest|Batchable|DefaultApexClass|InboundEmailService|Queueable] [-d <value>]
    [--api-version <value>]

FLAGS
  -d, --output-dir=<value>   [default: .] Directory for saving the created files.
  -n, --name=<value>         (required) Name of the generated Apex class.
  -t, --template=<option>    [default: DefaultApexClass] Template to use for file creation.
                             <options: ApexException|ApexUnitTest|BasicUnitTest|Batchable|DefaultApexClass|InboundEmailS
                             ervice|Queueable>
      --api-version=<value>  Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate an Apex class.

  Generates the Apex *.cls file and associated metadata file. These files must be contained in a parent directory called
  "classes" in your package directory. Either run this command from an existing directory of this name, or use the
  --output-dir flag to generate one or point to an existing one.

ALIASES
  $ sf force apex class create
  $ sf apex generate class

EXAMPLES
  Generate two metadata files associated with the MyClass Apex class (MyClass.cls and MyClass.cls-meta.xml) in the
  current directory:

    $ sf template generate apex class --name MyClass

  Similar to previous example, but generates the files in the "force-app/main/default/classes" directory:

    $ sf template generate apex class --name MyClass --output-dir force-app/main/default/classes

FLAG DESCRIPTIONS
  -d, --output-dir=<value>  Directory for saving the created files.

    The location can be an absolute path or relative to the current working directory. The default is the current
    directory.

  -n, --name=<value>  Name of the generated Apex class.

    The name can be up to 40 characters and must start with a letter.

  -t, --template=ApexException|ApexUnitTest|BasicUnitTest|Batchable|DefaultApexClass|InboundEmailService|Queueable

    Template to use for file creation.

    Supplied parameter values or default values are filled into a copy of the template.
```

_See code: [src/commands/template/generate/apex/class.ts](https://github.com/salesforcecli/plugin-templates/blob/57.10.5-qa.1/src/commands/template/generate/apex/class.ts)_

## `sf template generate apex trigger`

Generate an Apex trigger.

```
USAGE
  $ sf template generate apex trigger -n <value> [--json] [--flags-dir <value>] [-t ApexTrigger] [-d <value>] [--api-version
    <value>] [-s <value>] [-e before insert|before update|before delete|after insert|after update|after delete|after
    undelete...]

FLAGS
  -d, --output-dir=<value>   [default: .] Directory for saving the created files.
  -e, --event=<option>...    [default: before insert] Events that fire the trigger.
                             <options: before insert|before update|before delete|after insert|after update|after
                             delete|after undelete>
  -n, --name=<value>         (required) Name of the generated Apex trigger
  -s, --sobject=<value>      [default: SOBJECT] Salesforce object to generate a trigger on.
  -t, --template=<option>    [default: ApexTrigger] Template to use for file creation.
                             <options: ApexTrigger>
      --api-version=<value>  Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate an Apex trigger.

  Generates the Apex trigger *.trigger file and associated metadata file. These files must be contained in a parent
  directory called "triggers" in your package directory. Either run this command from an existing directory of this
  name, or use the --output-dir flag to generate one or point to an existing one.

  If you don't specify the --sobject flag, the .trigger file contains the generic placeholder SOBJECT; replace it with
  the Salesforce object you want to generate a trigger for. If you don't specify --event, "before insert" is used.

ALIASES
  $ sf force apex trigger create
  $ sf apex generate trigger

EXAMPLES
  Generate two files associated with the MyTrigger Apex trigger (MyTrigger.trigger and MyTrigger.trigger-meta.xml) in
  the current directory:

    $ sf template generate apex trigger --name MyTrigger

  Similar to the previous example, but generate the files in the "force-app/main/default/triggers" directory:

    $ sf template generate apex trigger --name MyTrigger --output-dir force-app/main/default/triggers

  Generate files for a trigger that fires on the Account object before and after an insert:

    $ sf template generate apex trigger --name MyTrigger --sobject Account --event "before insert,after insert"

FLAG DESCRIPTIONS
  -d, --output-dir=<value>  Directory for saving the created files.

    The location can be an absolute path or relative to the current working directory. The default is the current
    directory.

  -n, --name=<value>  Name of the generated Apex trigger

    The name can be up to 40 characters and must start with a letter.

  -t, --template=ApexTrigger  Template to use for file creation.

    Supplied parameter values or default values are filled into a copy of the template.
```

_See code: [src/commands/template/generate/apex/trigger.ts](https://github.com/salesforcecli/plugin-templates/blob/57.10.5-qa.1/src/commands/template/generate/apex/trigger.ts)_

## `sf template generate compute`

Generate a compute app in an existing project.

```
USAGE
  $ sf template generate compute -n <value> --compute-language node|python [--json] [--flags-dir <value>]
    [--compute-contact-email <value>] [-d <value>]

FLAGS
  -d, --output-dir=<value>             Directory for saving the created app.
  -n, --name=<value>                   (required) Name of the generated compute app.
      --compute-contact-email=<value>  Contact email for the External Client App of the compute app.
      --compute-language=<option>      (required) Language of the compute app.
                                       <options: node|python>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate a compute app in an existing project.

  Generates a starter compute app, which runs on Elastic Compute. Compute apps must be contained in a parent directory
  called "computeApps" in your package directory. By default, the app is created in the "computeApps" directory of your
  default package directory, for example force-app/main/default/computeApps. If you run this command from a directory
  named "computeApps", the app is created there. Outside a project, the default is the current directory. Use the
  --output-dir flag to specify a different "computeApps" directory.

  The command also adds the build and dependency folders of compute apps to the .forceignore file at the root of your
  project. To also generate the External Client App metadata that the app needs to call back into your org, specify
  --compute-contact-email.

  To create a new project that already contains a compute app, use "template generate project --template compute"
  instead.

EXAMPLES
  Generate a Node.js compute app called "mycompute" in the "computeApps" directory of your default package directory:

    $ sf template generate compute --name mycompute --compute-language node

  Generate a Python compute app and its External Client App metadata:

    $ sf template generate compute --name mycompute --compute-language python --compute-contact-email \
      dev@example.com

FLAG DESCRIPTIONS
  -d, --output-dir=<value>  Directory for saving the created app.

    The location can be an absolute path or relative to the current working directory. The directory must be named
    "computeApps" if you also specify --compute-contact-email, because the External Client App files are created next to
    it. The default is the "computeApps" directory of your default package directory, or the current directory outside a
    project.

  -n, --name=<value>  Name of the generated compute app.

    This name can contain only underscores and alphanumeric characters, and must be unique in your project. It must
    begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

  --compute-contact-email=<value>  Contact email for the External Client App of the compute app.

    When you specify this flag, the External Client App metadata files that the compute app needs to call back into your
    org are also generated, with this email as the contact. Without it, those files aren't generated.

  --compute-language=node|python  Language of the compute app.

    Choose "node" for a Node.js app or "python" for a Python app.
```

_See code: [src/commands/template/generate/compute/index.ts](https://github.com/salesforcecli/plugin-templates/blob/57.10.5-qa.1/src/commands/template/generate/compute/index.ts)_

## `sf template generate digital-experience site`

Generate an Experience Cloud site.

```
USAGE
  $ sf template generate digital-experience site -n <value> -t Build Your Own (LWR) [--json] [--flags-dir <value>] [-o <value>] [-p <value>]
    [-e <value>] [-d <value>]

FLAGS
  -d, --output-dir=<value>       Directory to generate the site files in.
  -e, --admin-email=<value>      Email address for the site administrator. Defaults to the username of the currently
                                 authenticated user.
  -n, --name=<value>             (required) Name of the Experience Cloud site to generate.
  -o, --target-org=<value>       Username or alias of the target org.
  -p, --url-path-prefix=<value>  URL path prefix for the site; must contain only alphanumeric characters.
  -t, --template-name=<option>   (required) Template to use when generating the site.
                                 <options: Build Your Own (LWR)>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate an Experience Cloud site.

  Creates the metadata of an Experience Cloud site with the specified template, name, and URL path prefix. The output
  includes all the necessary metadata files, including DigitalExperienceConfig, DigitalExperienceBundle, Network, and
  CustomSite.
  Unlike `sf community create`, which builds the site directly in the org, this command generates only the local
  metadata.

EXAMPLES
  Generate an Experience Cloud site using the Build Your Own (LWR) template. The site is called "mysite" and has the
  URL path prefix "mysite":

    $ sf template generate digital-experience site --template-name "Build Your Own (LWR)" --name mysite \
      --url-path-prefix mysite

  Generate an Experience Cloud site like the last example, but generate the files into the specified output directory:

    $ sf template generate digital-experience site --template-name "Build Your Own (LWR)" --name mysite \
      --url-path-prefix mysite --output-dir force-app/main/default

FLAG DESCRIPTIONS
  -d, --output-dir=<value>  Directory to generate the site files in.

    The location can be an absolute path or relative to the current working directory. If not specified, the command
    reads your sfdx-project.json file and uses the default package directory. When running outside a Salesforce DX
    project, defaults to the current directory.
```

_See code: [src/commands/template/generate/digital-experience/site.ts](https://github.com/salesforcecli/plugin-templates/blob/57.10.5-qa.1/src/commands/template/generate/digital-experience/site.ts)_

## `sf template generate flexipage`

Generate a FlexiPage, also known as a Lightning page.

```
USAGE
  $ sf template generate flexipage -n <value> -t RecordPage|AppPage|HomePage [--json] [--flags-dir <value>] [-d <value>]
    [--api-version <value>] [--label <value>] [--description <value>] [-s <value>] [--primary-field <value>]
    [--secondary-fields <value>...] [--detail-fields <value>...]

FLAGS
  -d, --output-dir=<value>           [default: .] Directory for saving the created files.
  -n, --name=<value>                 (required) Name of the FlexiPage.
  -s, --sobject=<value>              API name of the Salesforce object; required when creating a RecordPage.
  -t, --template=<option>            (required) Template type for the FlexiPage.
                                     <options: RecordPage|AppPage|HomePage>
      --api-version=<value>          Override the api version used for api requests made by this command
      --description=<value>          Description for the FlexiPage, which provides context about its purpose.
      --detail-fields=<value>...     Fields to display in the Details tab. Specify multiple fields separated by commas.
                                     Fields are split into two columns. Used only with RecordPage.
      --label=<value>                Label of this FlexiPage; if not specified, uses the FlexiPage name as the label.
      --primary-field=<value>        Primary field for the dynamic highlights header; typically 'Name'. Used only with
                                     RecordPage.
      --secondary-fields=<value>...  Secondary fields shown in the dynamic highlights header. Specify multiple fields
                                     separated by commas. Maximum of 11 fields. Used only with RecordPage.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate a FlexiPage, also known as a Lightning page.

  FlexiPages are the metadata types associated with a Lightning page. A Lightning page represents a customizable screen
  made up of regions containing Lightning components.

  You can use this command to generate these types of FlexiPages; specify the type with the --template flag:

  - AppPage: A Lightning page used as the home page for a custom app or a standalone application page.
  - HomePage: A Lightning page used to override the Home page in Lightning Experience.
  - RecordPage: A Lightning page used to override an object record page in Lightning Experience. Requires that you
  specify the object name with the --sobject flag.

EXAMPLES
  Generate a RecordPage FlexiPage for the Account object in the current directory:

    $ sf template generate flexipage --name Account_Record_Page --template RecordPage --sobject Account

  Generate an AppPage FlexiPage in the "force-app/main/default/flexipages" directory:

    $ sf template generate flexipage --name Sales_Dashboard --template AppPage --output-dir \
      force-app/main/default/flexipages

  Generate a HomePage FlexiPage with a custom label:

    $ sf template generate flexipage --name Custom_Home --template HomePage --label "Sales Home Page"

  Generate a RecordPage with dynamic highlights and detail fields:

    $ sf template generate flexipage --name Property_Page --template RecordPage --sobject Rental_Property__c \
      --primary-field Name --secondary-fields Property_Address__c,City__c --detail-fields \
      Name,Property_Address__c,City__c,Monthly_Rent__c,Bedrooms__c

FLAG DESCRIPTIONS
  -d, --output-dir=<value>  Directory for saving the created files.

    The location can be an absolute path or relative to the current working directory. The default is the current
    directory.

  -n, --name=<value>  Name of the FlexiPage.

    The name can contain only alphanumeric characters, must start with a letter, and can't end with an underscore or
    contain two consecutive underscores.

  -s, --sobject=<value>  API name of the Salesforce object; required when creating a RecordPage.

    For RecordPage FlexiPages, you must specify the associated object API name, such as 'Account', 'Opportunity', or
    'Custom_Object__c'. This sets the `sobjectType` field in the FlexiPage metadata.
```

_See code: [src/commands/template/generate/flexipage/index.ts](https://github.com/salesforcecli/plugin-templates/blob/57.10.5-qa.1/src/commands/template/generate/flexipage/index.ts)_

## `sf template generate lightning-out`

Generate the required metadata to scaffold a Lightning Out 2.0 app.

```
USAGE
  $ sf template generate lightning-out [--json] [--flags-dir <value>] [--app-name <value>] [--eca-name <value>] [--runtime
    LWR_CORE|CLWR] [--host-domains <value>...] [--components <value>...] [--eca-contact-email <value>]
    [--eca-callback-url <value>] [--site <value>] [--access guest|authenticated] [--definition-file <value>] [-d
    <value>]

FLAGS
  -d, --output-dir=<value>         [default: .] Directory for saving the created files.
      --access=<option>            Type of Experience Cloud site user who accesses a CLWR app.
                                   <options: guest|authenticated>
      --app-name=<value>           Developer name of the new Lightning Out 2.0 app.
      --components=<value>...      Name of a Lightning web component exposed by the app. Repeat the flag to specify more
                                   than one. Replaces, rather than merges with, any components in the --definition-file.
      --definition-file=<value>    Path to a JSON file describing the Lightning Out 2.0 app. Individual flags, when
                                   supplied, override the corresponding value in this file.
      --eca-callback-url=<value>   OAuth callback URL for the External Client Application.
      --eca-contact-email=<value>  Contact email for the External Client Application.
      --eca-name=<value>           Developer name of the External Client Application associated with the app.
      --host-domains=<value>...    HTTP or HTTPS origin of an external host page that embeds the app.
      --runtime=<option>           Runtime that serves the app.
                                   <options: LWR_CORE|CLWR>
      --site=<value>               Name of the Experience Cloud site to link a CLWR app to.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate the required metadata to scaffold a Lightning Out 2.0 app.

  Lightning Out 2.0 lets you embed custom Lightning web components (LWCs) into your external, non-Salesforce apps.

  This command gets you started by generating the seven metadata artifact types that a Lightning Out 2.0 app requires
  into your Salesforce DX project: LightningOutApp, MyDomain and Security settings, one CorsWhitelistOrigin per host
  domain, and the three External Client Application OAuth components (ExternalClientApplication,
  ExtlClntAppGlobalOauthSettings, ExtlClntAppOauthSettings). For a CLWR app with --access guest, the command generates
  only the LightningOutApp, because guest users don't log in. The command only generates files. It doesn't deploy any
  metadata to an org. When you deploy the generated LightningOutApp, its components and host domains replace the app's
  existing ones in the org, including any added in Setup. List every component and host domain the app needs, not just
  the new ones.

  Inputs can come from a --definition-file JSON, individual flags, or both. Flag values take precedence over the file on
  a per-key basis. The command validates the types of definition-file fields; the underlying generator performs the
  remaining structural validation, such as required fields and formats.

EXAMPLES
  Generate a Lightning Out 2.0 app using individual flags to specify the values:

    $ sf template generate lightning-out --app-name MyLoApp --runtime LWR_CORE --host-domains https://example.com \
      --eca-name MyLoAppEca --eca-contact-email dev@example.com --eca-callback-url https://example.com/cb

  Generate an app using the values in a JSON definition file called lo-def.json:

    $ sf template generate lightning-out --definition-file lo-def.json

  Generate the app into a specific directory:

    $ sf template generate lightning-out --definition-file lo-def.json --output-dir force-app/main/default

  Generate a CLWR app for authenticated users (the default) of the Experience Cloud site named "My Site", using a
  definition file for the other values:

    $ sf template generate lightning-out --runtime CLWR --site "My Site" --definition-file lo-def.json

  Generate a CLWR app for guest users of the Experience Cloud site named "My Site":

    $ sf template generate lightning-out --app-name MyLoApp --runtime CLWR --access guest --site "My Site" \
      --components c/myHeader

  Generate the app using most of the values from a definition file, but the --host-domains value overrides its
  equivalent in the file:

    $ sf template generate lightning-out --definition-file lo-def.json --host-domains https://staging.example.com

FLAG DESCRIPTIONS
  -d, --output-dir=<value>  Directory for saving the created files.

    The location can be an absolute path or relative to the current working directory. The default is the current
    directory.

  --access=guest|authenticated  Type of Experience Cloud site user who accesses a CLWR app.

    Valid values are "authenticated" (default) and "guest". With "authenticated", the command generates the app plus the
    External Client Application, CORS, and MyDomain and Security settings that site users need to log in. With "guest",
    the command generates only the app, because guest users don't log in. Used only with --runtime CLWR.

  --host-domains=<value>...  HTTP or HTTPS origin of an external host page that embeds the app.

    Repeat the flag to specify more than one. Replaces, rather than merges with, any hostDomains in the
    --definition-file. Not used for CLWR with --access guest.

  --runtime=LWR_CORE|CLWR  Runtime that serves the app.

    LWR_CORE serves the app from your Salesforce org to authenticated users. CLWR serves it from an Experience Cloud
    site to guest and authenticated users. For CLWR, specify the site with --site and the type of user with --access.

  --site=<value>  Name of the Experience Cloud site to link a CLWR app to.

    Use the site name shown on the All Sites page in Setup, not its URL path prefix. The site must be active and use the
    Lightning Out (LWR) or Build Your Own (LWR) template. Used only with --runtime CLWR. To deploy an app that's linked
    to a site, use API version 69.0 or later. This flag is required for CLWR unless the project's sourceApiVersion is
    below 69.0, because deploying a CLWR app without a site at 69.0 or later removes the app's existing site link.
```

_See code: [src/commands/template/generate/lightning-out/index.ts](https://github.com/salesforcecli/plugin-templates/blob/57.10.5-qa.1/src/commands/template/generate/lightning-out/index.ts)_

## `sf template generate lightning app`

Generate a Lightning App.

```
USAGE
  $ sf template generate lightning app -n <value> [--json] [--flags-dir <value>] [-t DefaultLightningApp] [-d <value>] [--api-version
    <value>]

FLAGS
  -d, --output-dir=<value>   [default: .] Directory for saving the created files.
  -n, --name=<value>         (required) Name of the generated Lightning App.
  -t, --template=<option>    [default: DefaultLightningApp] Template to use for file creation.
                             <options: DefaultLightningApp>
      --api-version=<value>  Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate a Lightning App.

  Generates a Lightning App bundle in the specified directory or the current working directory. The bundle consists of
  multiple files in a folder with the designated name.

ALIASES
  $ sf force lightning app create
  $ sf lightning generate app

EXAMPLES
  Generate the metadata files for a Lightning app bundle called "myapp" in the current directory:

    $ sf template generate lightning app --name myapp

  Similar to the previous example, but generate the files in the "force-app/main/default/aura" directory:

    $ sf template generate lightning app --name myapp --output-dir force-app/main/default/aura

FLAG DESCRIPTIONS
  -d, --output-dir=<value>  Directory for saving the created files.

    The location can be an absolute path or relative to the current working directory. The default is the current
    directory.

  -n, --name=<value>  Name of the generated Lightning App.

    The name can be up to 40 characters and must start with a letter.

  -t, --template=DefaultLightningApp  Template to use for file creation.

    Supplied parameter values or default values are filled into a copy of the template. For Lightning Web Components, if
    this flag isn't specified, the CLI command automatically selects the template based on the "defaultLwcLanguage"
    field in the DX project's "sfdx-project.json" file.
```

_See code: [src/commands/template/generate/lightning/app.ts](https://github.com/salesforcecli/plugin-templates/blob/57.10.5-qa.1/src/commands/template/generate/lightning/app.ts)_

## `sf template generate lightning component`

Generate a bundle for an Aura component or a Lightning web component.

```
USAGE
  $ sf template generate lightning component -n <value> [--json] [--flags-dir <value>] [-t
    default|analyticsDashboard|analyticsDashboardWithStep|typescript] [-d <value>] [--api-version <value>] [--type
    aura|lwc]

FLAGS
  -d, --output-dir=<value>   [default: .] Directory for saving the created files.
  -n, --name=<value>         (required) Name of the generated Lightning Component.
  -t, --template=<option>    [default: default] Template to use for file creation.
                             <options: default|analyticsDashboard|analyticsDashboardWithStep|typescript>
      --api-version=<value>  Override the api version used for api requests made by this command
      --type=<option>        [default: aura] Type of the component bundle.
                             <options: aura|lwc>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate a bundle for an Aura component or a Lightning web component.

  Generates the bundle in the specified directory or the current working directory. The bundle consists of multiple
  files in a directory with the designated name. Lightning web components are contained in the directory with name
  "lwc", Aura components in "aura".

  To generate a Lightning web component, pass "--type lwc" to the command. If you don’t specify --type, Salesforce CLI
  generates an Aura component by default.

ALIASES
  $ sf force lightning component create
  $ sf lightning generate component

EXAMPLES
  Generate the metadata files for an Aura component bundle in the current directory:

    $ sf template generate lightning component --name mycomponent

  Generate a Lightning web component bundle in the current directory:

    $ sf template generate lightning component --name mycomponent --type lwc

  Generate an Aura component bundle in the "force-app/main/default/aura" directory:

    $ sf template generate lightning component --name mycomponent --output-dir force-app/main/default/aura

  Generate a Lightning web component bundle in the "force-app/main/default/lwc" directory:

    $ sf template generate lightning component --name mycomponent --type lwc --output-dir force-app/main/default/lwc

  Generate a TypeScript Lightning Web Component:

    $ sf template generate lightning component --name mycomponent --type lwc --template typescript

FLAG DESCRIPTIONS
  -d, --output-dir=<value>  Directory for saving the created files.

    The location can be an absolute path or relative to the current working directory. The default is the current
    directory.

  -n, --name=<value>  Name of the generated Lightning Component.

    The name can be up to 40 characters and must start with a letter.

  -t, --template=default|analyticsDashboard|analyticsDashboardWithStep|typescript  Template to use for file creation.

    Supplied parameter values or default values are filled into a copy of the template. For Lightning Web Components, if
    this flag isn't specified, the CLI command automatically selects the template based on the "defaultLwcLanguage"
    field in the DX project's "sfdx-project.json" file.
```

_See code: [src/commands/template/generate/lightning/component.ts](https://github.com/salesforcecli/plugin-templates/blob/57.10.5-qa.1/src/commands/template/generate/lightning/component.ts)_

## `sf template generate lightning event`

Generate a Lightning Event.

```
USAGE
  $ sf template generate lightning event -n <value> [--json] [--flags-dir <value>] [-t DefaultLightningEvt] [-d <value>] [--api-version
    <value>]

FLAGS
  -d, --output-dir=<value>   [default: .] Directory for saving the created files.
  -n, --name=<value>         (required) Name of the generated Lightning Event.
  -t, --template=<option>    [default: DefaultLightningEvt] Template to use for file creation.
                             <options: DefaultLightningEvt>
      --api-version=<value>  Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate a Lightning Event.

  Generates a Lightning Event bundle in the specified directory or the current working directory. The bundle consists of
  multiple files in a folder with the designated name.

ALIASES
  $ sf force lightning event create
  $ sf lightning generate event

EXAMPLES
  Generate the metadata files for a Lightning event bundle called "myevent" in the current directory:

    $ sf template generate lightning event --name myevent

  Similar to previous example, but generate the files in the "force-app/main/default/aura" directory:

    $ sf template generate lightning event --name myevent --output-dir force-app/main/default/aura

FLAG DESCRIPTIONS
  -d, --output-dir=<value>  Directory for saving the created files.

    The location can be an absolute path or relative to the current working directory. The default is the current
    directory.

  -n, --name=<value>  Name of the generated Lightning Event.

    The name can be up to 40 characters and must start with a letter.

  -t, --template=DefaultLightningEvt  Template to use for file creation.

    Supplied parameter values or default values are filled into a copy of the template. For Lightning Web Components, if
    this flag isn't specified, the CLI command automatically selects the template based on the "defaultLwcLanguage"
    field in the DX project's "sfdx-project.json" file.
```

_See code: [src/commands/template/generate/lightning/event.ts](https://github.com/salesforcecli/plugin-templates/blob/57.10.5-qa.1/src/commands/template/generate/lightning/event.ts)_

## `sf template generate lightning interface`

Generate a Lightning Interface.

```
USAGE
  $ sf template generate lightning interface -n <value> [--json] [--flags-dir <value>] [-t DefaultLightningIntf] [-d <value>]
    [--api-version <value>]

FLAGS
  -d, --output-dir=<value>   [default: .] Directory for saving the created files.
  -n, --name=<value>         (required) Name of the generated Lightning Interface.
  -t, --template=<option>    [default: DefaultLightningIntf] Template to use for file creation.
                             <options: DefaultLightningIntf>
      --api-version=<value>  Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate a Lightning Interface.

  Generates a Lightning Interface bundle in the specified directory or the current working directory. The bundle
  consists of multiple files in a folder with the designated name.

ALIASES
  $ sf force lightning interface create
  $ sf lightning generate interface

EXAMPLES
  Generate the metadata files for a Lightning interface bundle called "myinterface" in the current directory:

    $ sf template generate lightning interface --name myinterface

  Similar to the previous example but generate the files in the "force-app/main/default/aura" directory:

    $ sf template generate lightning interface --name myinterface --output-dir force-app/main/default/aura

FLAG DESCRIPTIONS
  -d, --output-dir=<value>  Directory for saving the created files.

    The location can be an absolute path or relative to the current working directory. The default is the current
    directory.

  -n, --name=<value>  Name of the generated Lightning Interface.

    The name can be up to 40 characters and must start with a letter.

  -t, --template=DefaultLightningIntf  Template to use for file creation.

    Supplied parameter values or default values are filled into a copy of the template. For Lightning Web Components, if
    this flag isn't specified, the CLI command automatically selects the template based on the "defaultLwcLanguage"
    field in the DX project's "sfdx-project.json" file.
```

_See code: [src/commands/template/generate/lightning/interface.ts](https://github.com/salesforcecli/plugin-templates/blob/57.10.5-qa.1/src/commands/template/generate/lightning/interface.ts)_

## `sf template generate lightning test`

Generate a Lightning test.

```
USAGE
  $ sf template generate lightning test -n <value> [--json] [--flags-dir <value>] [-t DefaultLightningTest] [-d <value>]
    [--api-version <value>]

FLAGS
  -d, --output-dir=<value>   [default: .] Directory for saving the created files.
  -n, --name=<value>         (required) Name of the generated Lightning Test.
  -t, --template=<option>    [default: DefaultLightningTest] Template to use for file creation.
                             <options: DefaultLightningTest>
      --api-version=<value>  Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate a Lightning test.

  Generates the test in the specified directory or the current working directory. The .resource file and associated
  metadata file are generated.

ALIASES
  $ sf force lightning test create
  $ sf lightning generate test

EXAMPLES
  Generate the metadata files for the Lightning test called MyLightningTest in the current directory:

    $ sf template generate lightning test --name MyLightningTest

  Similar to the previous example but generate the files in the "force-app/main/default/lightningTests" directory:

    $ sf template generate lightning test --name MyLightningTest --output-dir force-app/main/default/lightningTests

FLAG DESCRIPTIONS
  -d, --output-dir=<value>  Directory for saving the created files.

    The location can be an absolute path or relative to the current working directory. The default is the current
    directory.

  -n, --name=<value>  Name of the generated Lightning Test.

    Name of the new Lightning test; can be up to 40 characters and must start with a letter.

  -t, --template=DefaultLightningTest  Template to use for file creation.

    Supplied parameter values or default values are filled into a copy of the template. For Lightning Web Components, if
    this flag isn't specified, the CLI command automatically selects the template based on the "defaultLwcLanguage"
    field in the DX project's "sfdx-project.json" file.
```

_See code: [src/commands/template/generate/lightning/test.ts](https://github.com/salesforcecli/plugin-templates/blob/57.10.5-qa.1/src/commands/template/generate/lightning/test.ts)_

## `sf template generate project`

Generate a Salesforce DX project.

```
USAGE
  $ sf template generate project -n <value> [--json] [--flags-dir <value>] [-t
    standard|empty|analytics|reactinternalapp|reactexternalapp|angularinternalapp|angularexternalapp|vueinternalapp|vuee
    xternalapp|agent|compute] [-d <value>] [-s <value>] [-p <value>] [-x] [--lwc-language javascript|typescript]
    [--compute-language node|python] [--compute-contact-email <value>] [--api-version <value>]

FLAGS
  -d, --output-dir=<value>             [default: .] Directory for saving the created files.
  -n, --name=<value>                   (required) Name of the generated project.
  -p, --default-package-dir=<value>    [default: force-app] Default package directory name.
  -s, --namespace=<value>              Namespace associated with this project and any connected scratch orgs.
  -t, --template=<option>              [default: standard] Template to use for project creation.
                                       <options: standard|empty|analytics|reactinternalapp|reactexternalapp|angularinter
                                       nalapp|angularexternalapp|vueinternalapp|vueexternalapp|agent|compute>
  -x, --manifest                       Generate a manifest (package.xml) for change-set based development.
      --api-version=<value>            Will set this version as sourceApiVersion in the sfdx-project.json file
      --compute-contact-email=<value>  Contact email for the External Client App of the compute app. Valid only with the
                                       compute template.
      --compute-language=<option>      Language of the compute app. Required when you specify the compute template.
                                       <options: node|python>
      --lwc-language=<option>          Language of the Lightning Web Components. If not specified, "javascript" is used.
                                       <options: javascript|typescript>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate a Salesforce DX project.

  A Salesforce DX project has a specific structure and a configuration file (sfdx-project.json) that identifies the
  directory as a Salesforce DX project. This command generates the necessary configuration files and directories to get
  you started.

  By default, the generated sfdx-project.json file sets the sourceApiVersion property to the default API version
  currently used by Salesforce CLI. To specify a different version, set the apiVersion configuration variable. For
  example: "sf config set apiVersion=57.0 --global".

ALIASES
  $ sf force project create
  $ sf project generate

EXAMPLES
  Generate a project called "mywork":

    $ sf template generate project --name mywork

  Similar to previous example, but generate the files in a directory called "myapp":

    $ sf template generate project --name mywork --default-package-dir myapp

  Similar to prevoius example, but also generate a default package.xml manifest file:

    $ sf template generate project --name mywork --default-package-dir myapp --manifest

  Generate a project with the minimum files and directories:

    $ sf template generate project --name mywork --template empty

  Generate a project in which the Lightning Web Components use TypeScript rather than the default JavaScript:

    $ sf template generate project --name mywork --lwc-language typescript

  Generate a project that contains a Node.js compute app called "mycompute":

    $ sf template generate project --name mycompute --template compute --compute-language node

  Generate a project that contains a Python compute app and its External Client App metadata:

    $ sf template generate project --name mycompute --template compute --compute-language python \
      --compute-contact-email dev@example.com

FLAG DESCRIPTIONS
  -d, --output-dir=<value>  Directory for saving the created files.

    The location can be an absolute path or relative to the current working directory. The default is the current
    directory.

  -n, --name=<value>  Name of the generated project.

    Generates a project directory with this name; any valid directory name is accepted. Also sets the "name" property in
    the sfdx-project.json file to this name.

  -p, --default-package-dir=<value>  Default package directory name.

    Metadata items such as classes and Lightning bundles are placed inside this folder.

  -t, --template=standard|empty|analytics|reactinternalapp|reactexternalapp|angularinternalapp|angularexternalapp|vueinternalapp|vueexternalapp|agent|compute

    Template to use for project creation.

    The template determines the sample configuration files and directories that this command generates. For example, the
    empty template provides these files and directory to get you started.

    - .forceignore
    - config/project-scratch-def.json
    - sfdx-project.json
    - package.json
    - force-app (basic source directory structure)

    The standard template provides a complete force-app directory structure so you know where to put your source. It
    also provides additional files and scripts, especially useful when using Salesforce Extensions for VS Code. For
    example:

    - .gitignore: Use Git for version control.
    - .prettierrc and .prettierignore: Use Prettier to format your Aura components.
    - .vscode/extensions.json: When launched, Visual Studio Code, prompts you to install the recommended extensions for
    your project.
    - .vscode/launch.json: Configures Replay Debugger.
    - .vscode/settings.json: Additional configuration settings.

    The analytics template provides similar files and the force-app/main/default/waveTemplates directory.

    The reactinternalapp and reactexternalapp templates provide React-based project scaffolding for internal and
    external UI bundle use cases.

    The angularinternalapp and angularexternalapp templates provide Angular-based project scaffolding for internal and
    external UI bundle use cases.

    The vueinternalapp and vueexternalapp templates provide Vue-based project scaffolding for internal and external UI
    bundle use cases.

    The agent template provides project scaffolding for building Agentforce agents and includes a sample agent called
    Local Info Agent.

    The compute template provides a project that contains a starter compute app, named after the project, that runs on
    Elastic Compute. You must also specify the language of the app with --compute-language. To also generate the
    External Client App metadata that the app needs, specify --compute-contact-email.

  -x, --manifest  Generate a manifest (package.xml) for change-set based development.

    Generates a default manifest (package.xml) for fetching Apex, Visualforce, Lightning components, and static
    resources.

  --api-version=<value>  Will set this version as sourceApiVersion in the sfdx-project.json file

    Override the api version used for api requests made by this command

  --compute-contact-email=<value>

    Contact email for the External Client App of the compute app. Valid only with the compute template.

    When you specify this flag, the project also contains the External Client App metadata files that the compute app
    needs to call back into your org, with this email as the contact. Without it, those files aren't generated.

  --compute-language=node|python  Language of the compute app. Required when you specify the compute template.

    Choose "node" for a Node.js app or "python" for a Python app. This flag is valid only with the compute template and
    has no default value.

  --lwc-language=javascript|typescript  Language of the Lightning Web Components. If not specified, "javascript" is used.

    When set to `'typescript'`, generates TypeScript configuration files (tsconfig.json, package.json with TypeScript
    dependencies, and TypeScript-aware ESLint config). When you deploy the TypeScript-based Lightning Web Components,
    the TypeScript files are first compiled locally for validation and then the `.ts` files are deployed to your org for
    server-side type stripping.
```

_See code: [src/commands/template/generate/project/index.ts](https://github.com/salesforcecli/plugin-templates/blob/57.10.5-qa.1/src/commands/template/generate/project/index.ts)_

## `sf template generate static-resource`

Generate a static resource.

```
USAGE
  $ sf template generate static-resource -n <value> [--json] [--flags-dir <value>] [--type <value>] [-d <value>]
  [--api-version <value>]

FLAGS
  -d, --output-dir=<value>   [default: .] Directory for saving the created files.
  -n, --name=<value>         (required) Name of the generated static resource.
      --api-version=<value>  Override the api version used for api requests made by this command
      --type=<value>         [default: application/zip] Content type (mime type) of the generated static resource.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate a static resource.

  Generates the metadata resource file in the specified directory or the current working directory. Static resource
  files must be contained in a parent directory called "staticresources" in your package directory. Either run this
  command from an existing directory of this name, or use the --output-dir flag to create one or point to an existing
  one.

ALIASES
  $ sf force staticresource create
  $ sf static-resource generate

EXAMPLES
  Generate the metadata file for a static resource called MyResource in the current directory:

    $ sf template generate static-resource --name MyResource

  Similar to previous example, but specifies a MIME type of application/json:

    $ sf template generate static-resource --name MyResource --type application/json

  Generate the resource file in the "force-app/main/default/staticresources" directory:

    $ sf template generate static-resource --name MyResource --output-dir force-app/main/default/staticresources

FLAG DESCRIPTIONS
  -d, --output-dir=<value>  Directory for saving the created files.

    The location can be an absolute path or relative to the current working directory. The default is the current
    directory.

  -n, --name=<value>  Name of the generated static resource.

    This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin
    with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

  --type=<value>  Content type (mime type) of the generated static resource.

    Must be a valid MIME type such as application/json, application/javascript, application/zip, text/plain, text/css,
    etc.
```

_See code: [src/commands/template/generate/static-resource/index.ts](https://github.com/salesforcecli/plugin-templates/blob/57.10.5-qa.1/src/commands/template/generate/static-resource/index.ts)_

## `sf template generate ui-bundle`

Generate a UI bundle, which contains the code and metadata to build a UI experience that uses non-native Salesforce frameworks, such as React or Angular.

```
USAGE
  $ sf template generate ui-bundle -n <value> [--json] [--flags-dir <value>] [-t default|reactbasic|angularbasic|vuebasic] [-l
    <value>] [-d <value>] [--api-version <value>]

FLAGS
  -d, --output-dir=<value>   Directory into which the files are created.
  -l, --label=<value>        Master label for the UI bundle.
  -n, --name=<value>         (required) API name of the generated UI bundle.
  -t, --template=<option>    [default: default] Template to use when creating the files for a specific UI framework.
                             <options: default|reactbasic|angularbasic|vuebasic>
      --api-version=<value>  Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate a UI bundle, which contains the code and metadata to build a UI experience that uses non-native Salesforce
  frameworks, such as React or Angular.

  Salesforce provides native UI frameworks, such as Lighting Web Components (LWC), to build applications that run on the
  Salesforce Platform. But you can also use non-native JavaScript- or TypeScript-based UI frameworks, such as React, to
  build a UI experience for the Salesforce Platform and that you can launch from the App Launcher.

  These non-native UI experiences are defined by the "UIBundle" metadata type in your DX project. Use this command to
  generate the required DX project structure and files. For example, when you run this command and specify the name
  MyUiBundle, then the files are generated into a "uiBundles/MyUiBundle" directory. Use the --output-dir flag to specify
  a different directory.

  Use the --template flag for generating the files to get started with a specific UI framework, such as React or
  Angular. Check out the README.md file in the generated "uiBundles/<bundlename>" directory for more information about
  the template.

EXAMPLES
  Generate a UI bundle called MyUiBundle in the current directory:

    $ sf template generate ui-bundle --name MyUiBundle

  Generate a React-based UI bundle:

    $ sf template generate ui-bundle --name MyReactApp --template reactbasic

  Generate an Angular-based UI bundle:

    $ sf template generate ui-bundle --name MyAngularApp --template angularbasic

  Generate a Vue-based UI bundle:

    $ sf template generate ui-bundle --name MyVueApp --template vuebasic

  Generate the React-based UI bundle in the "force-app/main/default/uiBundles" directory:

    $ sf template generate ui-bundle --name MyUiBundle --template reactbasic --output-dir \
      force-app/main/default/uiBundles

FLAG DESCRIPTIONS
  -d, --output-dir=<value>  Directory into which the files are created.

    The location can be an absolute path or relative to the current working directory.

    If not specified, the command reads your sfdx-project.json and defaults to "uiBundles" directory within your default
    package directory. When running outside a Salesforce DX project, defaults to the current directory.

    **Important:** This command automatically ensures the output directory ends with "uiBundles". If your specified path
    doesn't end with "uiBundles", it's automatically appended. The UI bundle is created at "<output-dir>/<name>".

    **Examples:**

    - "--output-dir force-app/main/default" → Creates a UI bundle at "force-app/main/default/uiBundles/MyUiBundle/"
    - "--output-dir force-app/main/default/uiBundles" → Creates a UI bundle at
    "force-app/main/default/uiBundles/MyUiBundle/" (no change)

  -l, --label=<value>  Master label for the UI bundle.

    If not specified, the label is derived from the name.

  -n, --name=<value>  API name of the generated UI bundle.

    This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin
    with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

  -t, --template=default|reactbasic|angularbasic|vuebasic

    Template to use when creating the files for a specific UI framework.

    Supplied parameter values or default values are filled into a copy of the template.
```

_See code: [src/commands/template/generate/ui-bundle/index.ts](https://github.com/salesforcecli/plugin-templates/blob/57.10.5-qa.1/src/commands/template/generate/ui-bundle/index.ts)_

## `sf template generate ui-embedding`

Generate a Lightning Web Component (LWC) bundle that wraps the <lightning-ui-embedding> base component.

```
USAGE
  $ sf template generate ui-embedding -n <value> -s <value> --sandbox
    allow-forms|allow-modals|allow-orientation-lock|allow-pointer-lock|allow-popups|allow-popups-to-escape-sandbox|allow
    -presentation|allow-same-origin|allow-scripts|allow-storage-access-by-user-activation|allow-top-navigation|allow-top
    -navigation-by-user-activation... --title <value> [--json] [--flags-dir <value>] [-d <value>] [--api-version
    <value>]

FLAGS
  -d, --output-dir=<value>   [default: .] Directory for saving the created files.
  -n, --name=<value>         (required) Name of the generated component; must be in PascalCase format.
  -s, --src=<value>          (required) Absolute HTTPS URL that the iframe will load.
      --api-version=<value>  Override the api version used for api requests made by this command
      --sandbox=<option>...  (required) Iframe sandbox token. Specify this flag multiple times to set more than one
                             token.
                             <options: allow-forms|allow-modals|allow-orientation-lock|allow-pointer-lock|allow-popups|a
                             llow-popups-to-escape-sandbox|allow-presentation|allow-same-origin|allow-scripts|allow-stor
                             age-access-by-user-activation|allow-top-navigation|allow-top-navigation-by-user-activation>
      --title=<value>        (required) Accessible title for the embedded iframe.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate a Lightning Web Component (LWC) bundle that wraps the <lightning-ui-embedding> base component.

  The generated LWC bundle consumes the first-party <lightning-ui-embedding> component, which is pre-wired with the
  three required attributes: the embedding URL (--src), iframe sandbox tokens, and an accessible iframe title (--title).

  The generated LWC bundle contains four files (.html, .js, .js-meta.xml, .css) in a directory named with the camelCased
  component name. The bundle must live under a parent folder named "lwc".

EXAMPLES
  Generate an embedding wrapper LWC in the current directory:

    $ sf template generate ui-embedding --name MyEmbeddingWrapper --src https://app.example.com --sandbox \
      allow-forms --title "Expense Report Embedding"

  Generate an embedding wrapper LWC in the "force-app/main/default/lwc" directory with multiple sandbox tokens:

    $ sf template generate ui-embedding --name MyEmbeddingWrapper --src https://app.example.com --sandbox \
      allow-forms --sandbox allow-scripts --title "Expense Report Embedding" --output-dir force-app/main/default/lwc

FLAG DESCRIPTIONS
  -d, --output-dir=<value>  Directory for saving the created files.

    The location can be an absolute path or relative to the current working directory. The default is the current
    directory.

  -n, --name=<value>  Name of the generated component; must be in PascalCase format.

    The component name is also used (camelCased) as the LWC folder name and file stem. Must contain only alphanumeric
    characters and start with a letter.

  -s, --src=<value>  Absolute HTTPS URL that the iframe will load.

    The URL is bound to the <lightning-ui-embedding> "src" attribute as a reactive property in the generated LWC. Must
    use HTTPS; plain HTTP is allowed only for localhost or 127.0.0.1 (for local development).

  --sandbox=allow-forms|allow-modals|allow-orientation-lock|allow-pointer-lock|allow-popups|allow-popups-to-escape-sandbox|allow-presentation|allow-same-origin|allow-scripts|allow-storage-access-by-user-activation|allow-top-navigation|allow-top-navigation-by-user-activation...

    Iframe sandbox token. Specify this flag multiple times to set more than one token.

    Each token is written into the space-separated "sandbox" attribute on <lightning-ui-embedding>. Only W3C-defined
    sandbox tokens are accepted.

  --title=<value>  Accessible title for the embedded iframe.

    Written to the "shell-title" attribute on <lightning-ui-embedding> and used as the iframe's accessible name
    (announced by screen readers).
```

_See code: [src/commands/template/generate/ui-embedding/index.ts](https://github.com/salesforcecli/plugin-templates/blob/57.10.5-qa.1/src/commands/template/generate/ui-embedding/index.ts)_

## `sf template generate visualforce component`

Generate a Visualforce Component.

```
USAGE
  $ sf template generate visualforce component -n <value> -l <value> [--json] [--flags-dir <value>] [-t DefaultVFComponent] [-d <value>]
    [--api-version <value>]

FLAGS
  -d, --output-dir=<value>   [default: .] Directory for saving the created files.
  -l, --label=<value>        (required) Visualforce Component label.
  -n, --name=<value>         (required) Name of the generated Visualforce Component.
  -t, --template=<option>    [default: DefaultVFComponent] Template to use for file creation.
                             <options: DefaultVFComponent>
      --api-version=<value>  Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate a Visualforce Component.

  The command generates the .Component file and associated metadata file in the specified directory or the current
  working directory by default.

ALIASES
  $ sf force visualforce component create
  $ sf visualforce generate component

EXAMPLES
  Generate the metadata files for a Visualforce component in the current directory:

    $ sf template generate visualforce component --name mycomponent --label mylabel

  Similar to previous example, but generate the files in the directory "force-app/main/default/components":

    $ sf template generate visualforce component --name mycomponent --label mylabel --output-dir components

FLAG DESCRIPTIONS
  -d, --output-dir=<value>  Directory for saving the created files.

    The location can be an absolute path or relative to the current working directory. The default is the current
    directory.

  -n, --name=<value>  Name of the generated Visualforce Component.

    The name can be up to 40 characters and must start with a letter.

  -t, --template=DefaultVFComponent  Template to use for file creation.

    Supplied parameter values or default values are filled into a copy of the template.
```

_See code: [src/commands/template/generate/visualforce/component.ts](https://github.com/salesforcecli/plugin-templates/blob/57.10.5-qa.1/src/commands/template/generate/visualforce/component.ts)_

## `sf template generate visualforce page`

Generate a Visualforce Page.

```
USAGE
  $ sf template generate visualforce page -n <value> -l <value> [--json] [--flags-dir <value>] [-d <value>]
  [--api-version <value>]

FLAGS
  -d, --output-dir=<value>   [default: .] Directory for saving the created files.
  -l, --label=<value>        (required) Visualforce Page label.
  -n, --name=<value>         (required) Name of the generated Visualforce Page.
      --api-version=<value>  Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate a Visualforce Page.

  The command generates the .Page file and associated metadata file in the specified directory or the current working
  directory by default.

ALIASES
  $ sf force visualforce page create
  $ sf visualforce generate page

EXAMPLES
  Generate the metadata files for a Visualforce page in the current directory:

    $ sf template generate visualforce page --name mypage --label mylabel

  Similar to previous example, but generate the files in the directory "force-app/main/default/pages":

    $ sf template generate visualforce page --name mypage --label mylabel --output-dir pages

FLAG DESCRIPTIONS
  -d, --output-dir=<value>  Directory for saving the created files.

    The location can be an absolute path or relative to the current working directory. The default is the current
    directory.

  -n, --name=<value>  Name of the generated Visualforce Page.

    The name can be up to 40 characters and must start with a letter.
```

_See code: [src/commands/template/generate/visualforce/page.ts](https://github.com/salesforcecli/plugin-templates/blob/57.10.5-qa.1/src/commands/template/generate/visualforce/page.ts)_

<!-- commandsstop -->
