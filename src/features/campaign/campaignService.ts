import axios from "axios";

export async function getCampaign(id: string) {
    const res = await axios.get(`/api/campaign/${id}`);
    return res.data;
}
