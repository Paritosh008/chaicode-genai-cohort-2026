import { OpenAI } from 'openai';

const client = new OpenAI({
    apiKey: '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',
});

async function main() {
    const result = await client.chat.completions.create({
        model: "gpt-5-mini",
        messages: [{ role: 'user', content:'tell me what is 10 * 2'}],

    });
    console.log(`Ans from OpenAI API:`, result.choices[0].message.content);
}

main();