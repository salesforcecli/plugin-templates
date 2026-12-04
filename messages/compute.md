# summary

Generate a compute app in an existing project.

# description

Generates a starter compute app, which runs on Elastic Compute, in the specified directory or the current working directory. Compute apps must be contained in a parent directory called "computeApps" in your package directory. Either run this command from an existing directory of this name, or use the --output-dir flag to create one or point to an existing one.

The command also adds the build and dependency folders of compute apps to the .forceignore file at the root of your project. To also generate the External Client App metadata that the app needs to call back into your org, specify --compute-contact-email.

To create a new project that already contains a compute app, use "template generate project --template compute" instead.

# examples

- Generate a Node.js compute app called "mycompute" in the "computeApps" directory of your default package directory:

  <%= config.bin %> <%= command.id %> --name mycompute --compute-language node --output-dir force-app/main/default/computeApps

- Generate a Python compute app and its External Client App metadata:

  <%= config.bin %> <%= command.id %> --name mycompute --compute-language python --compute-contact-email dev@example.com --output-dir force-app/main/default/computeApps

# flags.name.summary

Name of the generated compute app.

# flags.name.description

This name can contain only underscores and alphanumeric characters, and must be unique in your project. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

# flags.compute-language.summary

Language of the compute app.

# flags.compute-language.description

Choose "node" for a Node.js app or "python" for a Python app.

# flags.compute-contact-email.summary

Contact email for the External Client App of the compute app.

# flags.compute-contact-email.description

When you specify this flag, the External Client App metadata files that the compute app needs to call back into your org are also generated, with this email as the contact. Without it, those files aren't generated.
