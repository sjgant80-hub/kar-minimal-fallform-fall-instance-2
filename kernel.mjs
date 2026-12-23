export function handleFormSubmission(formData) {
    if (!formData || typeof formData !== 'object') {
        return { ok: false, why: 'Invalid input' };
    }

    const { name, email } = formData;
    if (!name || !email) {
        return { ok: false, why: 'Missing required fields' };
    }

    // Simple validation for email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return { ok: false, why: 'Invalid email format' };
    }

    return { ok: true, data: formData };
}
