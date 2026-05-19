const fs = require("node:fs");
const path = require("node:path");

const { DEFAULT_EXPERIMENT_ID, getExperiment } = require("./experiments");

function loadKnowledgeBase(experimentId) {
    const experiment = getExperiment(experimentId);
    const knowledgePath = path.resolve(process.cwd(), "knowledge", experiment.knowledge_file);

    if (!fs.existsSync(knowledgePath)) {
        return `当前实验“${experiment.name}”的知识库文件不存在，请检查 knowledge/${experiment.knowledge_file}。`;
    }

    return fs.readFileSync(knowledgePath, "utf-8");
}

function generateLocalDemoReply(userQuestion, experimentId) {
    const experiment = getExperiment(experimentId);
    const question = String(userQuestion || "").toLowerCase();

    const studyKeywords = ["目标", "目的", "原理", "预习", "介绍"];
    const guideKeywords = ["步骤", "怎么做", "操作", "接线", "烧录", "指导", "配置"];
    const troubleshootKeywords = ["不亮", "失败", "报错", "故障", "乱码", "不转", "没反应", "异常"];
    const reportKeywords = ["报告", "现象", "误差", "分析", "总结", "结论"];

    if (studyKeywords.some((keyword) => question.includes(keyword))) {
        return (
            `1. 实验名称\n当前实验为“${experiment.name}”，它属于嵌入式基础实验中的${experiment.subtitle}。\n\n` +
            "2. 学习目标\n" +
            "建议重点掌握该实验涉及的硬件接口作用、基本时序、关键寄存器或配置项，以及程序流程如何驱动硬件产生实验现象。\n\n" +
            "3. 预习重点\n" +
            "预习时优先看清楚引脚连接关系、输入输出电平逻辑、初始化步骤、主要函数调用顺序，以及实验中最容易出错的参数配置。\n\n" +
            "4. 建议做法\n" +
            "先用最小功能验证硬件和程序是否正常，再逐步扩展完整功能，这样更容易定位问题。\n\n" +
            "当前由于在线接口不可用，以上内容为本地演示模式生成。"
        );
    }

    if (guideKeywords.some((keyword) => question.includes(keyword))) {
        return (
            `1. 实验准备\n请先明确当前实验是“${experiment.name}”，准备好开发板、供电、连接线、下载器和对应外设模块。\n\n` +
            "2. 接线与配置\n根据原理图确认电源、地线、信号线连接无误，再完成 GPIO 或外设模块初始化，确保时钟、模式、波特率或采样参数配置正确。\n\n" +
            "3. 最小功能验证\n建议先验证一个最核心的功能点，例如是否能点亮一个灯、是否能收到一帧数据、是否能读到一个稳定采样值。\n\n" +
            "4. 完整实验执行\n在最小功能通过后，再补充完整流程、显示逻辑、异常处理和实验现象记录。\n\n" +
            "当前由于在线接口不可用，以上内容为本地演示模式生成。"
        );
    }

    if (troubleshootKeywords.some((keyword) => question.includes(keyword))) {
        return (
            `1. 先确认实验对象\n当前实验为“${experiment.name}”，排查时先不要同时怀疑所有环节，建议从供电、接线、初始化配置和核心时序四部分逐项检查。\n\n` +
            "2. 常见原因\n" +
            "常见问题包括引脚接错、地线未共地、外设模式配置不匹配、时钟或波特率设置错误、采样参数不合适，以及程序没有真正执行到目标流程。\n\n" +
            "3. 排查顺序\n" +
            "先查硬件连接，再查最小测试程序，再查关键参数，最后查完整业务逻辑。每次只改一个变量，避免把问题越调越乱。\n\n" +
            "4. 记录结论\n" +
            "把每一步现象和修改结果记录下来，后面写实验报告和答辩时会很有帮助。\n\n" +
            "当前由于在线接口不可用，以上内容为本地演示模式生成。"
        );
    }

    if (reportKeywords.some((keyword) => question.includes(keyword))) {
        return (
            `1. 实验现象\n在“${experiment.name}”实验中，应先客观描述程序运行后的实际现象，包括功能是否实现、结果是否稳定、是否出现异常。\n\n` +
            "2. 原因分析\n从硬件连接、参数配置、时序逻辑、外设初始化和环境干扰几个角度分析实验结果产生的原因。\n\n" +
            "3. 误差与问题\n如果结果和理论不完全一致，可以从定时精度、信号干扰、采样偏差、通信配置差异等方面写误差来源。\n\n" +
            "4. 改进建议\n可从优化接线、完善程序结构、增加调试输出、提升参数配置准确性等方向提出改进建议。\n\n" +
            "当前由于在线接口不可用，以上内容为本地演示模式生成。"
        );
    }

    return (
        `当前实验为“${experiment.name}”。你可以围绕实验原理、操作步骤、故障排查或实验报告继续提问。\n\n` +
        "为了让我回答得更准确，建议在问题里明确写出你关心的是原理、接线、程序配置、通信异常、采样偏差还是报告分析。\n\n" +
        "当前由于在线接口不可用，以上内容为本地演示模式生成。"
    );
}

async function callLlmApi(userQuestion, knowledge, experimentId) {
    const experiment = getExperiment(experimentId);
    const apiBase = (process.env.API_BASE || "https://api.deepseek.com").replace(/\/+$/, "");
    const apiKey = (process.env.API_KEY || "").trim();
    const modelName = (process.env.MODEL_NAME || "deepseek-chat").trim();

    if (!apiKey) {
        return generateLocalDemoReply(userQuestion, experimentId);
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 60000);

    try {
        const response = await fetch(`${apiBase}/chat/completions`, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${apiKey}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                model: modelName,
                messages: [
                    {
                        role: "system",
                        content:
                            "你是一名嵌入式基础实验智能助教，面向高校机电、电子、自动化相关实验教学。" +
                            `当前实验主题是“${experiment.name}”。` +
                            "回答时要优先参考给定知识库，结构清晰，适合学生理解。" +
                            "如果是故障排查问题，要给出可能原因和逐步排查方法；" +
                            "如果是实验报告问题，要给出实验现象、原因分析、误差来源和改进建议；" +
                            "涉及硬件操作时，要提醒先断电检查接线，避免短路和错误供电。",
                    },
                    {
                        role: "user",
                        content:
                            `以下是当前实验“${experiment.name}”的本地知识库内容：\n${knowledge}\n\n` +
                            `学生问题：${userQuestion}`,
                    },
                ],
                temperature: 0.4,
                stream: false,
            }),
            signal: controller.signal,
        });

        if (!response.ok) {
            throw new Error(`DeepSeek API responded with status ${response.status}`);
        }

        const result = await response.json();
        return result.choices?.[0]?.message?.content || generateLocalDemoReply(userQuestion, experimentId);
    } catch (error) {
        console.error("DeepSeek API error:", error);
        const fallbackReply = generateLocalDemoReply(userQuestion, experimentId);
        return `DeepSeek API 调用失败，已切换为本地演示模式。\n\n${fallbackReply}`;
    } finally {
        clearTimeout(timeout);
    }
}

module.exports = {
    DEFAULT_EXPERIMENT_ID,
    callLlmApi,
    loadKnowledgeBase,
};
