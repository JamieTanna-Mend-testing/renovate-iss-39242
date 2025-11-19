/**
 * @typedef {import('renovate/dist/config/types').AllConfig} AllConfig
 */

const fs = require('fs')

// let repoConfig = JSON.parse(fs.readFileSync('renovate.json'))

/** @type {AllConfig} */
let config = {
	onboarding: false,
	requireConfig: 'ignored',

	branchConcurrentLimit: 100,
	prConcurrentLimit: 100,
	// make sure that **??**
	prHourlyLimit: 1000,
	//
	// ...repoConfig,
	"extends": [
		"config:recommended",
		"security:minimumReleaseAgeNpm",
		":prImmediately",
	],
	packageRules: [
		{
			matchDatasources: ['npm'],
			prCreation: 'immediate',
		}
	]
}

module.exports = config;
