// src/components/Main.js
import React, { useReducer, useEffect } from 'react';
import BookingForm from './BookingForm';
import { fetchAPI, submitAPI } from '../api';
import { useNavigate } from 'react-router-dom'; // لو بتستخدم التوجيه، أو استخدم alert عادي

export function updateTimes(state, action) {
    if (action.type === 'UPDATE_TIMES') {
        return fetchAPI(action.payload);
    }
    return state;
}

export function initializeTimes() {
    const today = new Date().toISOString().split('T')[0];
    return fetchAPI(today);
}

function Main() {
    const [availableTimes, dispatch] = useReducer(updateTimes, [], initializeTimes);

    function changeDate(date) {
        dispatch({ type: 'UPDATE_TIMES', payload: date });
    }

    function submitForm(formData) {
        const isSubmitted = submitAPI(formData);
        if (isSubmitted) {
            alert("تم الحجز بنجاح! شكراً لك.");
        }
    }

    return (
        <main>
            <h1 style={{ textAlign: 'center', color: '#495E57' }}>Little Lemon Table Booking</h1>
            <BookingForm 
                availableTimes={availableTimes} 
                dispatch={changeDate} 
                submitForm={submitForm} 
            />
        </main>
    );
}

export default Main;