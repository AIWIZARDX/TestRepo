# Connecting Your Domain Name

Since this is a React application built with Vite, you need to deploy it to a hosting provider before you can connect your custom domain (e.g., `latticemachines.com`).

Here is the standard workflow using **Vercel** (recommended for React/Vite apps):

## Step 1: Push Code to GitHub
1.  Initialize a git repository if you haven't already:
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    ```
2.  Create a new repository on GitHub.com.
3.  Push your code to GitHub.

## Step 2: Deploy to Vercel
1.  Go to [vercel.com](https://vercel.com) and sign up/login.
2.  Click **"Add New..."** -> **"Project"**.
3.  Import your GitHub repository.
4.  Vercel will automatically detect it's a **Vite** project.
5.  Click **"Deploy"**.

## Step 3: Connect Your Domain
1.  Once deployed, go to your project dashboard on Vercel.
2.  Click **"Settings"** -> **"Domains"**.
3.  Enter your domain name (e.g., `latticemachines.com`) and click **"Add"**.
4.  Vercel will provide you with DNS records (usually an **A Record** and a **CNAME Record**).

## Step 4: Update DNS Records
1.  Log in to your domain registrar (GoDaddy, Namecheap, Google Domains, etc.).
2.  Go to the **DNS Management** section for your domain.
3.  Add the records provided by Vercel:
    *   **Type**: A | **Name**: @ | **Value**: 76.76.21.21 (Example)
    *   **Type**: CNAME | **Name**: www | **Value**: cname.vercel-dns.com
4.  Save changes. Propagation can take up to 48 hours, but usually happens within minutes.

## Alternative: Netlify
The process is very similar on Netlify:
1.  Login to Netlify -> "Add new site" -> "Import an existing project".
2.  Connect GitHub repo -> Deploy.
3.  Go to "Domain management" -> "Add custom domain".
4.  Update DNS records at your registrar as instructed by Netlify.
