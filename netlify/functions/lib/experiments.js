const EXPERIMENTS = {
    led_flow: {
        name: "LED 流水灯",
        subtitle: "GPIO 输出与时序控制基础实验",
        knowledge_file: "led_experiment.md",
        summary: "适合入门 GPIO 输出控制、延时、位操作和实验现象观察。",
        quick_prompts: [
            {
                title: "实验预习",
                description: "了解实验目标、原理和器材。",
                prompt: "请介绍 LED 流水灯实验的实验目标、实验原理和所需器材。",
            },
            {
                title: "操作指导",
                description: "获取接线、编译、烧录与观察流程。",
                prompt: "请一步一步指导我完成 LED 流水灯实验，包括接线、代码编写和烧录。",
            },
            {
                title: "故障排查",
                description: "定位 LED 不亮、全亮或不按顺序闪烁的问题。",
                prompt: "程序烧录成功了，但是 LED 不亮或者全亮不流水，应该怎么排查？",
            },
            {
                title: "报告辅助",
                description: "生成实验现象、误差分析和改进建议。",
                prompt: "帮我生成一段 LED 流水灯实验报告中的实验现象、误差分析和改进建议。",
            },
        ],
    },
    key_input: {
        name: "独立按键",
        subtitle: "GPIO 输入、消抖与人机交互基础实验",
        knowledge_file: "key_input.md",
        summary: "适合入门按键输入、电平采样、软件消抖和状态切换。",
        quick_prompts: [
            {
                title: "实验预习",
                description: "理解按键输入原理和上拉下拉方式。",
                prompt: "请介绍独立按键实验的目标、输入原理，以及上拉和下拉的区别。",
            },
            {
                title: "操作指导",
                description: "学习按键接线和消抖程序设计。",
                prompt: "请一步一步指导我完成独立按键实验，并解释软件消抖该怎么写。",
            },
            {
                title: "故障排查",
                description: "排查误触发、连按、按下无反应等问题。",
                prompt: "按键按下后程序经常误触发或没反应，我该如何排查接线和消抖问题？",
            },
            {
                title: "报告辅助",
                description: "整理按键实验现象与分析。",
                prompt: "帮我写一段独立按键实验的实验现象、问题分析和结论。",
            },
        ],
    },
    timer_interrupt: {
        name: "定时器中断",
        subtitle: "周期任务、定时与中断机制基础实验",
        knowledge_file: "timer_interrupt.md",
        summary: "适合入门定时器装载值、中断服务函数和周期任务调度。",
        quick_prompts: [
            {
                title: "实验预习",
                description: "理解定时器中断的工作机制。",
                prompt: "请介绍定时器中断实验的原理、装载值计算思路和应用场景。",
            },
            {
                title: "操作指导",
                description: "学习如何配置定时器和编写中断服务函数。",
                prompt: "请一步一步指导我完成定时器中断实验，并说明中断服务函数怎么写。",
            },
            {
                title: "故障排查",
                description: "排查不进中断、频率不准等问题。",
                prompt: "我的定时器中断没有进入或者中断频率不准，应该怎么排查？",
            },
            {
                title: "报告辅助",
                description: "总结定时误差与实验结论。",
                prompt: "帮我写一段定时器中断实验的实验现象、误差来源和改进建议。",
            },
        ],
    },
    uart: {
        name: "串口通信 UART",
        subtitle: "异步串行通信基础实验",
        knowledge_file: "uart.md",
        summary: "适合入门波特率、收发流程、串口助手联调和调试输出。",
        quick_prompts: [
            {
                title: "实验预习",
                description: "理解 UART 帧格式和波特率概念。",
                prompt: "请介绍 UART 串口通信实验的基本原理、帧格式和波特率含义。",
            },
            {
                title: "操作指导",
                description: "学习串口初始化、发送和接收。",
                prompt: "请一步一步指导我完成 UART 串口通信实验，包括初始化、发送和接收。",
            },
            {
                title: "故障排查",
                description: "排查乱码、收不到数据、回传异常。",
                prompt: "串口助手出现乱码或者单片机收不到数据，我该怎么排查？",
            },
            {
                title: "报告辅助",
                description: "整理串口联调现象与分析。",
                prompt: "帮我写一段 UART 串口通信实验的实验现象、问题分析和实验结论。",
            },
        ],
    },
    i2c: {
        name: "I2C 通信",
        subtitle: "双线同步总线基础实验",
        knowledge_file: "i2c.md",
        summary: "适合入门主从通信、器件地址、应答位和总线时序。",
        quick_prompts: [
            {
                title: "实验预习",
                description: "理解起始、停止、应答和地址机制。",
                prompt: "请介绍 I2C 通信实验的原理，包括起始位、停止位、应答位和器件地址。",
            },
            {
                title: "操作指导",
                description: "学习 I2C 读写流程和典型接线。",
                prompt: "请一步一步指导我完成 I2C 通信实验，并讲清楚主机读写从机的流程。",
            },
            {
                title: "故障排查",
                description: "排查无应答、总线占用和读写失败。",
                prompt: "I2C 设备没有应答或者读写失败，应该从哪些方面排查？",
            },
            {
                title: "报告辅助",
                description: "总结总线通信现象与问题分析。",
                prompt: "帮我写一段 I2C 通信实验的实验现象、常见问题和改进建议。",
            },
        ],
    },
    spi: {
        name: "SPI 通信",
        subtitle: "高速同步串行接口基础实验",
        knowledge_file: "spi.md",
        summary: "适合入门主从时钟、片选、全双工传输和模式配置。",
        quick_prompts: [
            {
                title: "实验预习",
                description: "理解 SPI 四线接口和工作模式。",
                prompt: "请介绍 SPI 通信实验的工作原理、四根信号线含义以及 CPOL/CPHA。",
            },
            {
                title: "操作指导",
                description: "学习 SPI 初始化和主从收发流程。",
                prompt: "请一步一步指导我完成 SPI 通信实验，并说明主机如何与从机收发数据。",
            },
            {
                title: "故障排查",
                description: "排查片选错误、时序不匹配和数据错位。",
                prompt: "SPI 通信时读到的数据不对或者没有响应，我该怎么排查时序和片选？",
            },
            {
                title: "报告辅助",
                description: "整理 SPI 通信实验记录。",
                prompt: "帮我写一段 SPI 通信实验的实验现象、错误原因和实验总结。",
            },
        ],
    },
    adc: {
        name: "ADC 采样",
        subtitle: "模拟量采集基础实验",
        knowledge_file: "adc.md",
        summary: "适合入门采样分辨率、参考电压、传感器输入和数据换算。",
        quick_prompts: [
            {
                title: "实验预习",
                description: "理解 ADC 采样原理和分辨率。",
                prompt: "请介绍 ADC 采样实验的原理、分辨率、参考电压和数值换算关系。",
            },
            {
                title: "操作指导",
                description: "学习 ADC 初始化与采样流程。",
                prompt: "请一步一步指导我完成 ADC 采样实验，包括初始化、启动采样和结果处理。",
            },
            {
                title: "故障排查",
                description: "排查采样值跳变、偏差大和不稳定。",
                prompt: "ADC 采样值不稳定或者偏差很大，我应该如何排查硬件和软件配置？",
            },
            {
                title: "报告辅助",
                description: "整理采样结果和误差分析。",
                prompt: "帮我写一段 ADC 采样实验的实验现象、误差来源和改进建议。",
            },
        ],
    },
    pwm_motor: {
        name: "PWM 电机控制",
        subtitle: "脉宽调制与执行器控制基础实验",
        knowledge_file: "pwm_motor.md",
        summary: "适合入门占空比、频率设置、驱动电路和速度控制。",
        quick_prompts: [
            {
                title: "实验预习",
                description: "理解 PWM 原理和电机驱动基本结构。",
                prompt: "请介绍 PWM 电机控制实验的原理、占空比作用以及驱动电路的基本要求。",
            },
            {
                title: "操作指导",
                description: "学习 PWM 输出配置与电机调速。",
                prompt: "请一步一步指导我完成 PWM 电机控制实验，并说明如何调节占空比实现调速。",
            },
            {
                title: "故障排查",
                description: "排查电机不转、抖动或速度异常。",
                prompt: "PWM 输出正常但电机不转或者抖动严重，我应该怎么排查？",
            },
            {
                title: "报告辅助",
                description: "整理电机控制现象与分析。",
                prompt: "帮我写一段 PWM 电机控制实验的实验现象、问题分析和优化建议。",
            },
        ],
    },
};

const DEFAULT_EXPERIMENT_ID = "led_flow";

function getExperiment(experimentId) {
    return EXPERIMENTS[experimentId] || EXPERIMENTS[DEFAULT_EXPERIMENT_ID];
}

module.exports = {
    DEFAULT_EXPERIMENT_ID,
    EXPERIMENTS,
    getExperiment,
};
