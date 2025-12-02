public with sharing class FiberServiceabilityController {
    @AuraEnabled(cacheable=true)
    public static String checkServiceability(String address) {
        FiberApiConfig__mdt config = [SELECT ApiEndpoint__c, ApiKey__c FROM FiberApiConfig__mdt LIMIT 1];
        HttpRequest req = new HttpRequest();
        req.setEndpoint(config.ApiEndpoint__c);
        req.setMethod('POST');
        req.setHeader('Content-Type', 'application/json');
        req.setHeader('x-api-key', config.ApiKey__c);
        req.setBody('{"address": "' + address + '"}');
        Http http = new Http();
        HttpResponse res = http.send(req);
        if (res.getStatusCode() == 200) {
            Map<String, Object> result = (Map<String, Object>) JSON.deserializeUntyped(res.getBody());
            return (String)result.get('serviceability'); // "Serviceable" or "Not serviceable"
        } else {
            throw new AuraHandledException('API call failed: ' + res.getStatus());
        }
    }
}
