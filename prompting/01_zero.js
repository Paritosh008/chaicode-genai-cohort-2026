import { OpenAI } from 'openai';

const client = new OpenAI({
    apiKey: '',
});

async function main() {
    const result = await client.chat.completions.create({
        model: "gpt-5-mini",
        messages: [{ role: 'user', content:'tell me what is 10 * 2'}],

    });
    console.log(`Ans from OpenAI API:`, result.choices[0].message.content);
}

main();
