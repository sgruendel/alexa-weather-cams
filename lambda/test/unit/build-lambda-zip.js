import { expect } from 'chai';

import { runtimeFiles } from '../../scripts/build-lambda-zip.js';

describe('Lambda zip build', function () {
    it('packages only runtime modules, package manifests, and de-DE.json', function () {
        expect(
            runtimeFiles([
                'index.js',
                'api.js',
                'eslint.config.js',
                'package.json',
                'package-lock.json',
                'jsconfig.json',
                'output.json',
                'de-DE.json',
                'event.json',
                '.env',
                'README.md',
            ]),
        ).to.deep.equal([
            'api.js',
            'de-DE.json',
            'index.js',
            'package-lock.json',
            'package.json',
        ]);
    });
});
