public with sharing class FiberServiceabilityControllerTest {
    @isTest
    static void testServiceable() {
        Test.startTest();
        String result = FiberServiceabilityController.checkServiceability('123 Main St');
        System.assertEquals('Serviceable', result);
        Test.stopTest();
    }
    @isTest
    static void testNotServiceable() {
        Test.startTest();
        String result = FiberServiceabilityController.checkServiceability('999 Nowhere Rd');
        System.assertEquals('Not serviceable', result);
        Test.stopTest();
    }
}
