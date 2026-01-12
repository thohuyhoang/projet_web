import { Fox } from './fox'; // Import a concrete class instead

describe('Animal Model', () => {
  it('should create an instance of a concrete animal (Fox)', () => {
    const animal = new Fox(); 
    expect(animal).toBeTruthy();
    
  
  });
});