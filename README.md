# React Learning Journey

A personal log of my React learning process — including introduction, installation steps, concepts, and examples.

## Introduction

<ul> <li> React is a JavaScript library for building user interfaces.</li>
     <li> It helps create reusable UI components and manage application state efficiently.</li>
     <li> It is also known as React.js</li>
     <li> It was developed and maintained by Facebook.</li>
     <li> Launched in 2013</li>
</ul>

## Why React?

- Component-based architecture
- Fast rendering with Virtual DOM
- Strong ecosystem and community

## Installation

1. Open terminal and run > node -v
   This command is used to findout the latest version that was installed in our machine

2. Use this website https://nodejs.org/ to install the latest package of the node modules

## Creating a react app

We can download the react app using two ways.

- **Create React App (CRA)**
  - This is was provided by official react team
- **Vite**
  - Much faster and smaller bundle sizes

### Steps to be followed:

1.  **Run the command in Terminal/Command Prompt**

    ```bash
    npm create vite @4.1.0
    ```

    Here 4.1.0 is a version number of vite. If you're not aware of the version you can use the below command

    ```bash
    npm create vite @latest
    ```

2.  It will ask you to enter the Project name, Package name, Framework and Variant. We have to fil those details.

    ![alt text](image.png)

    Once it is done, it will generate a Host Path.

3.  Open the created folder in the VS.

    ```bash
        cd <Project Folder>
    ```

4.  Run the below commands

    ```bash
        npm install
    ```

    ```bash
        npm run dev
    ```

    ![alt text](image-1.png)

    Once we completed these steps, the initial React App is completed. We can run that host path in browser and see the initial output.
