import api from "./api";

/*
 * Get all crop masters
 */
export const getAllCropMasters = async () => {

    const response = await api.get(
        "/crop-master"
    );

    return response.data;

};