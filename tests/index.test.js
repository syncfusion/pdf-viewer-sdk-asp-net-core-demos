const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const sourcePath = path.join(__dirname, '..', 'wwwroot', 'scripts', 'index.js');
const source = fs.readFileSync(sourcePath, 'utf8');
const start = source.indexOf('function setSamplelist() {');
const end = source.indexOf('\nfunction setTreeData()', start);
const setSamplelist = source.slice(start, end);

test('setSamplelist uses the current route when dataSource is not initialized', () => {
    const listView = { dataSource: undefined };
    const expectedSamples = [{ name: 'PDF Viewer sample' }];
    const context = {
        ej: {
            base: {
                select: () => ({ ej2_instances: [listView] })
            }
        },
        controlSampleData: { pdfviewer: expectedSamples },
        location: { pathname: '/pdfviewer/default' }
    };

    vm.runInNewContext(setSamplelist, context);
    context.setSamplelist();

    assert.equal(listView.dataSource, expectedSamples);
});
