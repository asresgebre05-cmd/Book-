# GitHub import from an Android phone

The easiest phone workflow is to upload the ZIP as one file, then use a one-time GitHub Actions workflow to expand the source tree.

1. Create the repository and keep it private while you are configuring secrets (you can change visibility later).
2. In the repository, use **Add file → Upload files** and upload `BookNow_Ethiopia_Repo_Ready_Package.zip` to the repository root. Commit the upload.
3. Use **Add file → Create new file** and set the filename to `.github/workflows/import-archive.yml`.
4. Copy the complete content of `tools/import-archive.yml` into the editor and commit the file.
5. Open **Actions → Import BookNow source archive → Run workflow**. Wait for the workflow to finish.
6. Refresh the repository. The source folders should now be at the repository root. The archive is removed by the workflow.

The workflow needs repository Actions to be enabled and the workflow permission **Read and write permissions** (Settings → Actions → General → Workflow permissions). Do not upload `.env` files or credentials. `tools/import-archive.yml` is a copy of the workflow in `.github/workflows/import-archive.yml`.
