# alexa-weather-cams

[![CI](https://github.com/sgruendel/alexa-weather-cams/actions/workflows/node.js.yaml/badge.svg?branch=master)](https://github.com/sgruendel/alexa-weather-cams/actions/workflows/node.js.yaml)
[![Depfu](https://badges.depfu.com/badges/b8f06fe17133c715afb81c201937f472/count.svg)](https://depfu.com/github/sgruendel/alexa-weather-cams?project_id=33665)
[![Node.js 26](https://img.shields.io/badge/Node.js-26-339933?logo=nodedotjs&logoColor=white)](mise.toml)
[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue.svg)](LICENSE)

Alexa skill for DWD weather cameras. Camera names and exact synonyms come from
`skill-package/interactionModels/custom/de-DE.json`, shared with Lambda through `lambda/de-DE.json`.
APL devices show an image, camera name, and DWD attribution. Alexa app cards and voice-only responses
are also supported.

Run `mise install` from the repository root to install Node 26, matching the Lambda runtime in `ask-resources.json`.
With Mise activated in your shell, run the following commands from `lambda/`:

```bash
npm ci
npm run lint
npm test
```

See [TESTING.md](TESTING.md) for individual suites, coverage, CI, deployed Alexa setup, and device checks.

For deployment, copy `lambda/.env.example` to `lambda/.env` and set `SKILL_ID`. For e2e tests, also set
`ASK_PROFILE` to a dedicated, non-default ASK CLI test profile. The local `.env` is ignored by Git.
Deployment always uses the ASK CLI `default` profile;
`ASK_PROFILE` is used only by deployed-skill tests.
Run `npm run skill:deploy` from `lambda/` to deploy both the Lambda and skill manifest. Deploying only
the Lambda or interaction model does not enable the APL interface that an Echo Show needs to render
the camera image. The command initializes ASK CLI's ignored project state from `SKILL_ID` and refuses
to deploy if an existing state file targets a different skill. It stages only the runtime files in
`dist/lambda` for ASK CLI, so use it instead of running `ask deploy` directly.

APL devices fetch images directly and require the image server to permit cross-origin requests. The DWD
image server does not return a CORS header, so the skill exposes a restricted image proxy through the
existing Lambda. Configure a public Function URL with URL-only invocation permission, then set the Lambda
environment variable `IMAGE_PROXY_BASE_URL` to its `/image/` URL. The handler accepts only known camera
IDs and the 816-pixel JPEG used by APL.

The APL manifest and document follow Amazon's
[viewport configuration](https://developer.amazon.com/en-US/docs/alexa/alexa-presentation-language/apl-select-the-viewport-profiles-your-skill-supports.html)
and [APL interface](https://developer.amazon.com/en-US/docs/alexa/alexa-presentation-language/apl-interface.html)
references.

Deployment packaging and historical-image navigation remain separate follow-ups.
