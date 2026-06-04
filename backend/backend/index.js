exports.handler = async (event) => {
    const response = {
        statusCode: 200,
        headers: {
            "Access-Control-Allow-Origin": "*", // Allows frontend to talk to backend
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ message: "Hello from AWS Lambda via Vercel CDN!" }),
    };
    return response;
};