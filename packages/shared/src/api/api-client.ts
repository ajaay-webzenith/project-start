import createClient from "openapi-react-query";
import { fetchClient } from "./fetch-client";

export const $api = createClient(fetchClient);
