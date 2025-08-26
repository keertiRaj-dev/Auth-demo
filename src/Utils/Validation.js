const NAME_RE = /^[A-Za-z ]+$/;
const USER_PASS_CHAR_RE = /^[A-Za-z0-9._@#$!%^&*()-]+$/;
const GMAIL_RE = /^[A-Za-z0-9._%+-]+@gmail\.com$/i;
const PHONE_RE = /^\+?[1-9]\d{0,3}([ -]?\d){6,12}$/;


export function validateName(v) {
    if (!v) return "Name is required";
    if (!NAME_RE.test(v)) return "Only alphabets and spaces allowed";
    return null;
}


export function validateUserName(v) {
    if (!v) return "Username is required";
    if (v.length < 3) return "Username must be at least 3 characters";
    if (!USER_PASS_CHAR_RE.test(v))
        return "Use letters, numbers, or . _ @ # $ ! % ^ & * ( ) - only";
    return null;
}


export function validatePassword(v, username) {
    if (!v) return "Password is required";
    if (v.length < 6) return "Password must be at least 6 characters";
    if (!USER_PASS_CHAR_RE.test(v))
        return "Use letters, numbers, or . _ @ # $ ! % ^ & * ( ) - only";
    if (username && v === username) return "Username and password must differ";
    return null;
}


export function validateConfirmPassword(confirm, pass) {
    if (!confirm) return "Confirm your password";
    if (confirm !== pass) return "Passwords do not match";
    return null;
}


export function validateEmail(v) {
    if (!v) return "Email is required";
    if (!GMAIL_RE.test(v)) return "Enter a valid Gmail address (e.g., name@gmail.com)";
    return null;
}


export function validatePhone(v) {
    if (!v) return "Phone is required";
    if (!PHONE_RE.test(v)) return "Use country code + number (e.g., +91 9876543210)";
    return null;
}