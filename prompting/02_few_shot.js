import { OpenAI } from 'openai';

const client = new OpenAI({
    apiKey: ' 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',
});

async function main() {
    const result = await client.chat.completions.create({
        model: 'gpt-5-mini',
        messages: [
            { 
                role: 'developer', 
            content: `
            what is 2 + 2 equals? 
            Do not anything else in ans, take the samples from the examples.
            Examples:
            -what is 5 + 4?
            Expected Output: 9 (Nine)
            - What is 10 + 10?
            Expected Output: 20 (Twenty)
            `,
        },
    ],

    });
    console.log(`Ans from OpenAI API:`, result.choices[0].message.content);
}

main();