
const fs = require('fs');
const path = require('path');

const resultsDir = __dirname; // Playwright's default output is in the root
const outputCsv = path.join(__dirname, 'test_results.csv');
const jsonReportFile = 'test-results.json';

async function generateCsvReport() {
    let csvContent = "Test Name,Status,Duration (ms)\n";
    const uniqueTestNames = new Set();

    try {
        // Clear existing data and write header
        await fs.promises.writeFile(outputCsv, csvContent);

        const filePath = path.join(resultsDir, jsonReportFile);
        const data = await fs.promises.readFile(filePath, 'utf8');
        const result = JSON.parse(data);

        // Playwright JSON reporter structure
        for (const suite of result.suites) {
            // Check for nested suites
            if (suite.suites && suite.suites.length > 0) {
                for (const nestedSuite of suite.suites) {
                    for (const spec of nestedSuite.specs) {
                        for (const test of spec.tests) {
                            const testName = spec.title || 'N/A';
                            const status = test.results[0].status || 'N/A';
                            const duration = test.results[0].duration || 'N/A';

                            const uniqueIdentifier = `${spec.file}:${testName}`; // More unique

                            if (!uniqueTestNames.has(uniqueIdentifier)) {
                                uniqueTestNames.add(uniqueIdentifier);
                                csvContent += `"${testName}","${status}",${duration}\n`;
                            }
                        }
                    }
                }
            } else {
                // Handle specs directly under the main suite if no nested suites
                for (const spec of suite.specs) {
                    for (const test of spec.tests) {
                        const testName = spec.title || 'N/A';
                        const status = test.results[0].status || 'N/A';
                        const duration = test.results[0].duration || 'N/A';

                        const uniqueIdentifier = `${spec.file}:${testName}`; // More unique

                        if (!uniqueTestNames.has(uniqueIdentifier)) {
                            uniqueTestNames.add(uniqueIdentifier);
                            csvContent += `"${testName}","${status}",${duration}\n`;
                        }
                    }
                }
            }
        }

        // Write new data to the CSV file
        await fs.promises.writeFile(outputCsv, csvContent);
        console.log(`CSV report generated successfully at ${outputCsv}`);
    } catch (error) {
        console.error('Error generating CSV report:', error);
    }
}

generateCsvReport();
