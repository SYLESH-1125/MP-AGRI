import { 
  collection, 
  doc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  getDocs, 
  getDoc, 
  query, 
  where, 
  orderBy, 
  limit,
  DocumentData,
  QuerySnapshot
} from 'firebase/firestore';
import { db } from './firebase';

// Types for Farmer
export interface Farmer {
  id?: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  farmSize: number; // in acres
  cropTypes: string[];
  location: {
    latitude: number;
    longitude: number;
    district: string;
    state: string;
  };
  soilType: string;
  irrigationType: string;
  registrationDate: Date;
  isActive: boolean;
  farmingExperience: number; // in years
  preferredLanguage: string;
  profileImage?: string;
}

// Types for Officer
export interface Officer {
  id?: string;
  name: string;
  email: string;
  phone: string;
  employeeId: string;
  department: string;
  designation: string;
  jurisdiction: {
    districts: string[];
    state: string;
  };
  specialization: string[];
  joinDate: Date;
  isActive: boolean;
  assignedFarmers?: string[]; // Array of farmer IDs
  profileImage?: string;
}

// Farmer Collection Operations
export class FarmerService {
  private static collectionName = 'farmers';

  static async createFarmer(farmer: Omit<Farmer, 'id'>): Promise<string> {
    try {
      const docRef = await addDoc(collection(db, this.collectionName), {
        ...farmer,
        registrationDate: new Date(),
        isActive: true
      });
      return docRef.id;
    } catch (error) {
      console.error('Error creating farmer:', error);
      throw error;
    }
  }

  static async getFarmer(id: string): Promise<Farmer | null> {
    try {
      const docRef = doc(db, this.collectionName, id);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() } as Farmer;
      } else {
        return null;
      }
    } catch (error) {
      console.error('Error getting farmer:', error);
      throw error;
    }
  }

  static async getAllFarmers(): Promise<Farmer[]> {
    try {
      const querySnapshot = await getDocs(collection(db, this.collectionName));
      const farmers: Farmer[] = [];
      
      querySnapshot.forEach((doc) => {
        farmers.push({ id: doc.id, ...doc.data() } as Farmer);
      });
      
      return farmers;
    } catch (error) {
      console.error('Error getting all farmers:', error);
      throw error;
    }
  }

  static async getFarmersByLocation(district: string, state: string): Promise<Farmer[]> {
    try {
      const q = query(
        collection(db, this.collectionName),
        where('location.district', '==', district),
        where('location.state', '==', state),
        where('isActive', '==', true)
      );
      
      const querySnapshot = await getDocs(q);
      const farmers: Farmer[] = [];
      
      querySnapshot.forEach((doc) => {
        farmers.push({ id: doc.id, ...doc.data() } as Farmer);
      });
      
      return farmers;
    } catch (error) {
      console.error('Error getting farmers by location:', error);
      throw error;
    }
  }

  static async updateFarmer(id: string, updates: Partial<Farmer>): Promise<void> {
    try {
      const docRef = doc(db, this.collectionName, id);
      await updateDoc(docRef, updates);
    } catch (error) {
      console.error('Error updating farmer:', error);
      throw error;
    }
  }

  static async deleteFarmer(id: string): Promise<void> {
    try {
      const docRef = doc(db, this.collectionName, id);
      await deleteDoc(docRef);
    } catch (error) {
      console.error('Error deleting farmer:', error);
      throw error;
    }
  }

  static async deactivateFarmer(id: string): Promise<void> {
    try {
      await this.updateFarmer(id, { isActive: false });
    } catch (error) {
      console.error('Error deactivating farmer:', error);
      throw error;
    }
  }
}

// Officer Collection Operations
export class OfficerService {
  private static collectionName = 'officers';

  static async createOfficer(officer: Omit<Officer, 'id'>): Promise<string> {
    try {
      const docRef = await addDoc(collection(db, this.collectionName), {
        ...officer,
        joinDate: new Date(),
        isActive: true,
        assignedFarmers: []
      });
      return docRef.id;
    } catch (error) {
      console.error('Error creating officer:', error);
      throw error;
    }
  }

  static async getOfficer(id: string): Promise<Officer | null> {
    try {
      const docRef = doc(db, this.collectionName, id);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() } as Officer;
      } else {
        return null;
      }
    } catch (error) {
      console.error('Error getting officer:', error);
      throw error;
    }
  }

  static async getAllOfficers(): Promise<Officer[]> {
    try {
      const querySnapshot = await getDocs(collection(db, this.collectionName));
      const officers: Officer[] = [];
      
      querySnapshot.forEach((doc) => {
        officers.push({ id: doc.id, ...doc.data() } as Officer);
      });
      
      return officers;
    } catch (error) {
      console.error('Error getting all officers:', error);
      throw error;
    }
  }

  static async getOfficersByJurisdiction(district: string, state: string): Promise<Officer[]> {
    try {
      const q = query(
        collection(db, this.collectionName),
        where('jurisdiction.districts', 'array-contains', district),
        where('jurisdiction.state', '==', state),
        where('isActive', '==', true)
      );
      
      const querySnapshot = await getDocs(q);
      const officers: Officer[] = [];
      
      querySnapshot.forEach((doc) => {
        officers.push({ id: doc.id, ...doc.data() } as Officer);
      });
      
      return officers;
    } catch (error) {
      console.error('Error getting officers by jurisdiction:', error);
      throw error;
    }
  }

  static async updateOfficer(id: string, updates: Partial<Officer>): Promise<void> {
    try {
      const docRef = doc(db, this.collectionName, id);
      await updateDoc(docRef, updates);
    } catch (error) {
      console.error('Error updating officer:', error);
      throw error;
    }
  }

  static async deleteOfficer(id: string): Promise<void> {
    try {
      const docRef = doc(db, this.collectionName, id);
      await deleteDoc(docRef);
    } catch (error) {
      console.error('Error deleting officer:', error);
      throw error;
    }
  }

  static async assignFarmerToOfficer(officerId: string, farmerId: string): Promise<void> {
    try {
      const officer = await this.getOfficer(officerId);
      if (officer) {
        const updatedFarmers = [...(officer.assignedFarmers || []), farmerId];
        await this.updateOfficer(officerId, { assignedFarmers: updatedFarmers });
      }
    } catch (error) {
      console.error('Error assigning farmer to officer:', error);
      throw error;
    }
  }

  static async unassignFarmerFromOfficer(officerId: string, farmerId: string): Promise<void> {
    try {
      const officer = await this.getOfficer(officerId);
      if (officer && officer.assignedFarmers) {
        const updatedFarmers = officer.assignedFarmers.filter(id => id !== farmerId);
        await this.updateOfficer(officerId, { assignedFarmers: updatedFarmers });
      }
    } catch (error) {
      console.error('Error unassigning farmer from officer:', error);
      throw error;
    }
  }

  static async deactivateOfficer(id: string): Promise<void> {
    try {
      await this.updateOfficer(id, { isActive: false });
    } catch (error) {
      console.error('Error deactivating officer:', error);
      throw error;
    }
  }
}

// Utility functions
export const FirebaseCollections = {
  farmer: FarmerService,
  officer: OfficerService
};

// Sample data creation functions for testing
export const createSampleData = async () => {
  try {

    // Sample Farmer Data
    const sampleFarmer: Omit<Farmer, 'id'> = {
      name: "Raj Kumar",
      email: "raj.kumar@example.com",
      phone: "+91-9876543210",
      address: "Village Patna, Post Guwahati",
      farmSize: 3.5,
      cropTypes: ["Rice", "Wheat", "Mustard"],
      location: {
        latitude: 26.1445,
        longitude: 91.7362,
        district: "Kamrup",
        state: "Assam"
      },
      soilType: "Loamy",
      irrigationType: "Borewell + Rainwater harvesting",
      registrationDate: new Date(),
      isActive: true,
      farmingExperience: 15,
      preferredLanguage: "Assamese"
    };

    // Sample Officer Data
    const sampleOfficer: Omit<Officer, 'id'> = {
      name: "Dr. Priya Sharma",
      email: "priya.sharma@agri.gov.in",
      phone: "+91-9876543211",
      employeeId: "AGR001",
      department: "Agriculture",
      designation: "Agricultural Extension Officer",
      jurisdiction: {
        districts: ["Kamrup", "Nalbari", "Barpeta"],
        state: "Assam"
      },
      specialization: ["Crop Management", "Soil Health", "Pest Control"],
      joinDate: new Date(),
      isActive: true
    };

    // Create the sample records
    const farmerId = await FarmerService.createFarmer(sampleFarmer);
    const officerId = await OfficerService.createOfficer(sampleOfficer);

    // Assign farmer to officer
    await OfficerService.assignFarmerToOfficer(officerId, farmerId);

    console.log('Sample data created successfully!');
    console.log('Farmer ID:', farmerId);
    console.log('Officer ID:', officerId);

    return { farmerId, officerId };
  } catch (error) {
    console.error('Error creating sample data:', error);
    throw error;
  }
};

// Function to check Firebase connection status
export const getFirebaseConnectionStatus = () => {
  return true; // Simplified - assume Firebase is available
};