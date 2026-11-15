import { Injectable } from '@nestjs/common';

@Injectable()
export class EligibilityService {
  checkEligibility(lastDonationDate: Date | null): { eligible: boolean; message: string } {
    if (!lastDonationDate) {
      return { eligible: true, message: 'Donor is eligible to donate blood.' };
    }

    const today = new Date();
    const lastDonation = new Date(lastDonationDate);
    const diffTime = Math.abs(today.getTime() - lastDonation.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

   
    const requiredDays = 90;

    if (diffDays >= requiredDays) {
      return { eligible: true, message: 'Donor is eligible to donate blood.' };
    } else {
      const remainingDays = requiredDays - diffDays;
      return {
        eligible: false,
        message: `Donor is not eligible yet. Please wait ${remainingDays} more days.`,
      };
    }
  }
}