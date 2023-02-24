# IOIO WebApp

## Commands
From root `./` run any of the following. ***Important*** to use `yarn` instead of `npm`. 

- NextJS
    - `yarn dev` build for local development.
    - `yarn build` build for production.
    - `yarn start` run the local server (Do not use for local development).
- ESLint
    - `yarn lint` shows the lint problems found in the project.
    - `yarn lint:fix` fixes some linting problems found in the project.

## Stack
- Frameworks
    - React
    - [NextJS](https://nextjs.org/)
- Tools
    - Typescript
- Libraries
    - [Antd](http://ant.design/)
- Code style
    - Prettier
    - ESlit

## Analytics
- Facebook Pixel ID: We took [NextJS Facebook pixel example](https://github.com/vercel/next.js/tree/canary/examples/with-facebook-pixel) as an example.
 
## Deployment
Make sure all your changes are even with master branch and then run in terminal
 
`$ git push origin master:dev` 

# Common Actions

## Update ENV Secret

- Create
`gcloud secrets create webapp_prod --data-file .env.prod`

- Update
`gcloud secrets versions add webapp_prod --data-file .env.prod`

## Submit

`gcloud builds submit`

## Add Service Account Permission

`gcloud projects add-iam-policy-binding $PROJECT --member $SERVICE_ACCOUNT --role roles/cloudsql.client`
