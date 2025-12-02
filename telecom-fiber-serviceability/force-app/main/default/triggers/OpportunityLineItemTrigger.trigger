trigger OpportunityLineItemTrigger on OpportunityLineItem (before insert, before update) {
    for (OpportunityLineItem oli : Trigger.new) {
        if (oli.PricebookEntryId != null && oli.OpportunityId != null) {
            // Replace with actual logic to check product name and serviceability
            String productName = 'Fiber 1 Gbps'; // Query for actual product name
            Boolean isServiceable = true; // Call FiberServiceabilityController if needed
            if (!isServiceable && productName == 'Fiber 1 Gbps') {
                oli.addError('Cannot add Fiber 1 Gbps product: Address is not fiber-serviceable.');
            }
        }
    }
}
