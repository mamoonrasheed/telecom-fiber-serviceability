import { LightningElement, api, wire } from 'lwc';
import checkServiceability from '@salesforce/apex/FiberServiceabilityController.checkServiceability';

export default class FiberServiceability extends LightningElement {
    @api address;
    serviceabilityResult = '';
    error;

    handleCheck() {
        checkServiceability({ address: this.address })
            .then(result => {
                this.serviceabilityResult = result;
                this.error = undefined;
            })
            .catch(error => {
                this.error = error.body.message;
                this.serviceabilityResult = '';
            });
    }
}
