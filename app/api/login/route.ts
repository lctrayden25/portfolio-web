export const POST = async (req: Request) => {
    const { name } = await req.json();
    return new Response(name);
};
