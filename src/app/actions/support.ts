'use server';

export async function submitSupportRequest(
  prevState: { error?: string; success?: boolean } | undefined,
  formData: FormData
) {
  const name = formData.get('name');
  const email = formData.get('email');
  const message = formData.get('message');

  if (!name || !email || !message) {
    return { error: 'Please fill out all fields.' };
  }

  // In a real app, you would process this, e.g., send an email or save to a database.
  console.log('Support Request Received:');
  console.log({ name, email, message });

  return { success: true };
}
