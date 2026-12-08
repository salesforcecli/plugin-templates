# summary

Generate a compute app in an existing project.

# description

Generates a starter compute app, which runs on Elastic Compute. Compute apps must be contained in a parent directory called "computeApps" in your package directory. By default, the app is created in the "computeApps" directory of your default package directory, for example force-app/main/default/computeApps. If you run this command from a directory named "computeApps", the app is created there. Outside a project, the default is the current directory. Use the --output-dir flag to specify a different "computeApps" directory.

The command also adds the build and dependency folders of compute apps to the .forceignore file at the root of your project. To also generate the External Client App metadata that the app needs to call back into your org, specify --compute-contact-email.

To create a new project that already contains a compute app, use "template generate project --template compute" instead.

# examples

- Generate a Node.js compute app called "mycompute" in the "computeApps" directory of your default package directory:

  <%= config.bin %> <%= command.id %> --name mycompute --compute-language node

- Generate a Python compute app and its External Client App metadata:

  <%= config.bin %> <%= command.id %> --name mycompute --compute-language python --compute-contact-email dev@example.com

# flags.name.summary

Name of the generated compute app.

# flags.name.description

This name can contain only underscores and alphanumeric characters, and must be unique in your project. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

# flags.output-dir.summary

Directory for saving the created app.

# flags.output-dir.description

The location can be an absolute path or relative to the current working directory. The directory must be named "computeApps" if you also specify --compute-contact-email, because the External Client App files are created next to it. The default is the "computeApps" directory of your default package directory, or the current directory outside a project.

# flags.compute-language.summary

Language of the compute app.

# flags.compute-language.description

Choose "node" for a Node.js app or "python" for a Python app.

# flags.compute-contact-email.summary

Contact email for the External Client App of the compute app.

# flags.compute-contact-email.description

When you specify this flag, the External Client App metadata files that the compute app needs to call back into your org are also generated, with this email as the contact. Without it, those files aren't generated.
