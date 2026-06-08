// src/components/BookingForm.js
import React, { useState } from 'react';

function BookingForm({ availableTimes, dispatch, submitForm }) {
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [guests, setGuests] = useState(1);
    const [occasion, setOccasion] = useState('Birthday');

    // التحقق من صحة الفورم قبل الإرسال (Client-side validation)
    const isFormValid = () => {
        return date !== '' && time !== '' && guests >= 1 && guests <= 10;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isFormValid()) {
            submitForm({ date, time, guests, occasion });
        }
    };

    const handleDateChange = (e) => {
        setDate(e.target.value);
        dispatch(e.target.value); // تحديث المواعيد المتاحة بناءً على التاريخ
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: 'grid', maxWidth: '200px', gap: '20px', margin: '0 auto' }} aria-label="Booking Form">
            
            <label htmlFor="res-date">Choose date *</label>
            <input 
                type="date" 
                id="res-date" 
                value={date} 
                onChange={handleDateChange} 
                required 
                aria-required="true"
            />

            <label htmlFor="res-time">Choose time *</label>
            <select 
                id="res-time" 
                value={time} 
                onChange={(e) => setTime(e.target.value)} 
                required
                aria-required="true"
            >
                <option value="">Select a time</option>
                {availableTimes.map((t) => (
                    <option key={t} value={t}>{t}</option>
                ))}
            </select>

            <label htmlFor="guests">Number of guests *</label>
            <input 
                type="number" 
                placeholder="1" 
                min="1" 
                max="10" 
                id="guests" 
                value={guests} 
                onChange={(e) => setGuests(parseInt(e.target.value))} 
                required
                aria-required="true"
            />

            <label htmlFor="occasion">Occasion</label>
            <select 
                id="occasion" 
                value={occasion} 
                onChange={(e) => setOccasion(e.target.value)}
            >
                <option value="Birthday">Birthday</option>
                <option value="Anniversary">Anniversary</option>
            </select>

            <button 
                type="submit" 
                disabled={!isFormValid()} 
                aria-label="On Click to reserve a table"
                style={{
                    backgroundColor: isFormValid() ? '#F4CE14' : '#EDEFEE',
                    color: '#333333',
                    padding: '10px',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: isFormValid() ? 'pointer' : 'not-allowed'
                }}
            >
                Make Your Reservation
            </button>
        </form>
    );
}

export default BookingForm;