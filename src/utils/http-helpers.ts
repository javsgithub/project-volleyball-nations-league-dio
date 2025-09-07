import HttpResponse from "../models/http-response-mpdel";

export const ok = async (data: any): Promise<HttpResponse> => {
    return {
        statusCode: 200,
        body: data
    };
};

export const created = async (): Promise<HttpResponse> => {
    return {
        statusCode: 201,
        body: {
            message: "Player created successfully"
        }
    };
}

export const noContent = async(): Promise<HttpResponse> => {
    return {
        statusCode: 204,
        body: null
    };
}

export const badRequest = async(data: any): Promise<HttpResponse> => {
    return {
        statusCode: 400,
        body: data
    };
}

export const notFound = async(data: any): Promise<HttpResponse> => {
    return {
        statusCode: 404,
        body: data
    }
}
