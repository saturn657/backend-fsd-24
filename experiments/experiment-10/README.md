# Experiment 10: Publish the MongoDB + Express project on GitHub

The REST API from Experiment 9 is the project to publish.

## Steps

1. Create a GitHub repository for the project.
2. Keep the source code, package.json and package-lock.json in the repository.
3. Add a .gitignore file that excludes node_modules and environment files.
4. Never commit database passwords, Atlas connection strings or other secrets.
5. Initialize Git, stage the project and create a meaningful commit.
6. Add the GitHub repository as the origin remote and push the main branch.
7. Open the repository on GitHub and verify that the source files and README are visible.

Example commands from the project directory:

```bash
git init
git add .
git commit -m "Add student REST API"
git branch -M main
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
```

Replace the URL with the repository you create. Do not add node_modules or a real .env file.
