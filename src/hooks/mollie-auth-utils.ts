import { SDKOptions } from "../lib/config.js";
import { HTTPClientError } from "../models/errors/httpclienterrors.js";

export function clientCanHaveGlobalFields(options: SDKOptions): boolean {
    const security = options.security;
    if (!security) return false;

    const securityObj = typeof security === "function" ? security() : security;
    if (securityObj instanceof Promise) return false;

    const token = (securityObj as { apiKey?: string; advancedAccessToken?: string; oAuth?: string }).apiKey
        || (securityObj as { apiKey?: string; advancedAccessToken?: string; oAuth?: string }).advancedAccessToken
        || (securityObj as { apiKey?: string; advancedAccessToken?: string; oAuth?: string }).oAuth;
    return !!token && token.startsWith("access_");
}

export function clientHasGlobalFields(options: SDKOptions): boolean {
    return !!options.testmode || !!options.profileId;
}

/**
 * An error that is raised when the client creation is invalid due to invalid inputs or configuration.
 *
 * Defined here (rather than relying on the Speakeasy-generated error module) because Speakeasy only
 * conditionally generates `ClientCreationError` based on usage within its own generated code, and can
 * drop it on regeneration if nothing in the generated code references it.
 */
export class ClientCreationError extends HTTPClientError {
    override readonly name = "ClientCreationError";
}
