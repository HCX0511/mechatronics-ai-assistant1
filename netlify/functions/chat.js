const { DEFAULT_EXPERIMENT_ID, callLlmApi, loadKnowledgeBase } = require("./lib/chat-service");

exports.handler = async (event) => {
    if (event.httpMethod !== "POST") {
        return {
            statusCode: 405,
            headers: {
                "Content-Type": "application/json; charset=utf-8",
            },
            body: JSON.stringify({ reply: "Method Not Allowed" }),
        };
    }

    try {
        const data = JSON.parse(event.body || "{}");
        const userQuestion = (data.message || "").trim();
        const experimentId = data.experimentId || DEFAULT_EXPERIMENT_ID;

        if (!userQuestion) {
            return {
                statusCode: 400,
                headers: {
                    "Content-Type": "application/json; charset=utf-8",
                },
                body: JSON.stringify({ reply: "请输入你的实验问题后再发送。" }),
            };
        }

        const knowledge = loadKnowledgeBase(experimentId);
        const reply = await callLlmApi(userQuestion, knowledge, experimentId);

        return {
            statusCode: 200,
            headers: {
                "Content-Type": "application/json; charset=utf-8",
            },
            body: JSON.stringify({ reply }),
        };
    } catch (error) {
        console.error("Chat function error:", error);
        return {
            statusCode: 500,
            headers: {
                "Content-Type": "application/json; charset=utf-8",
            },
            body: JSON.stringify({ reply: "服务暂时不可用，请稍后再试。" }),
        };
    }
};
