import { clientAPI } from "@/actions";
import { Specialization } from "@repo/lib";

export async function fetchSpecializations() {
  return clientAPI.get<Specialization[]>("/expert/specializations");
}

export default fetchSpecializations;
