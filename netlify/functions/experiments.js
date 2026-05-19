const { DEFAULT_EXPERIMENT_ID, EXPERIMENTS } = require("./lib/experiments");

exports.handler = async () => ({
    statusCode: 200,
    headers: {
        "Content-Type": "application/json; charset=utf-8",
    },
    body: JSON.stringify({
        defaultExperimentId: DEFAULT_EXPERIMENT_ID,
        experiments: EXPERIMENTS,
    }),
});
