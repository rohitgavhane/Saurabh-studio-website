const nodemailer = require('nodemailer');

// Configure nodemailer transporter
const transporter = nodemailer.createTransport({
  service: 'gmail', // or your preferred email service
  auth: {
    user: process.env.EMAIL_USER, // your email
    pass: process.env.EMAIL_PASS, // your app password
  },
});

// Alternative configuration for other email services
// const transporter = nodemailer.createTransporter({
//   host: 'smtp.your-email-provider.com',
//   port: 587,
//   secure: false,
//   auth: {
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASS,
//   },
// });

// @desc    Send contact form email
// @route   POST /api/contact
exports.sendContactEmail = async (req, res) => {
  try {
    const { name, email, phone, venue, location, date, days } = req.body;

    // Validation
    if (!name || !email || !phone || !location || !date) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all required fields'
      });
    }

    // Format the wedding date for better readability
    const formattedDate = new Date(date).toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    // Email to you (the studio owner)
    const adminEmailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.ADMIN_EMAIL || process.env.EMAIL_USER, // your email
      subject: `🎉 New Wedding Inquiry from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
          <div style="background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
            <h2 style="color: #333; text-align: center; margin-bottom: 30px; border-bottom: 2px solid #000; padding-bottom: 15px;">
              🎉 New Wedding Inquiry
            </h2>
            
            <div style="background-color: #f8f8f8; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
              <h3 style="color: #555; margin-top: 0;">Client Information</h3>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-weight: bold; color: #666;">Name:</td>
                  <td style="padding: 10px 0; border-bottom: 1px solid #eee; color: #333;">${name}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-weight: bold; color: #666;">Email:</td>
                  <td style="padding: 10px 0; border-bottom: 1px solid #eee; color: #333;">
                    <a href="mailto:${email}" style="color: #007bff; text-decoration: none;">${email}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-weight: bold; color: #666;">Phone:</td>
                  <td style="padding: 10px 0; border-bottom: 1px solid #eee; color: #333;">
                    <a href="tel:${phone}" style="color: #007bff; text-decoration: none;">${phone}</a>
                  </td>
                </tr>
              </table>
            </div>

            <div style="background-color: #f0f8ff; padding: 20px; border-radius: 8px;">
              <h3 style="color: #555; margin-top: 0;">Wedding Details</h3>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #ddd; font-weight: bold; color: #666;">Wedding Date:</td>
                  <td style="padding: 10px 0; border-bottom: 1px solid #ddd; color: #333; font-weight: bold;">${formattedDate}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #ddd; font-weight: bold; color: #666;">Location:</td>
                  <td style="padding: 10px 0; border-bottom: 1px solid #ddd; color: #333;">${location}</td>
                </tr>
                ${venue ? `
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #ddd; font-weight: bold; color: #666;">Venue/Event Details:</td>
                  <td style="padding: 10px 0; border-bottom: 1px solid #ddd; color: #333;">${venue}</td>
                </tr>
                ` : ''}
                ${days ? `
                <tr>
                  <td style="padding: 10px 0; font-weight: bold; color: #666;">Number of Days:</td>
                  <td style="padding: 10px 0; color: #333;">${days} day${days > 1 ? 's' : ''}</td>
                </tr>
                ` : ''}
              </table>
            </div>

            <div style="text-align: center; margin-top: 30px; padding: 20px; background-color: #fff5f5; border-radius: 8px; border-left: 4px solid #dc3545;">
              <p style="margin: 0; color: #666; font-style: italic;">
                📞 Don't forget to respond within 48 hours as promised!
              </p>
            </div>
          </div>
        </div>
      `
    };

    // Confirmation email to the client
    const clientEmailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: `Thank you for contacting Saurabh Studio - We'll be in touch soon!`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
          <div style="background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
            <h2 style="color: #333; text-align: center; margin-bottom: 20px;">Thank You, ${name}!</h2>
            
            <p style="color: #666; font-size: 16px; line-height: 1.6;">
              We've received your wedding inquiry and we're excited about the possibility of capturing your special day!
            </p>

            <div style="background-color: #f8f8f8; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="color: #555; margin-top: 0;">What happens next?</h3>
              <ul style="color: #666; line-height: 1.8;">
                <li>We'll review your requirements carefully</li>
                <li>Our team will prepare a customized quote for your ${formattedDate} wedding</li>
                <li>We'll contact you within 48 hours via email or phone</li>
                <li>We can schedule a call to discuss your vision in detail</li>
              </ul>
            </div>

            <div style="background-color: #e8f5e8; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h4 style="color: #333; margin-top: 0;">Your Wedding Details:</h4>
              <p style="color: #666; margin: 5px 0;"><strong>Date:</strong> ${formattedDate}</p>
              <p style="color: #666; margin: 5px 0;"><strong>Location:</strong> ${location}</p>
              ${venue ? `<p style="color: #666; margin: 5px 0;"><strong>Venue:</strong> ${venue}</p>` : ''}
              ${days ? `<p style="color: #666; margin: 5px 0;"><strong>Duration:</strong> ${days} day${days > 1 ? 's' : ''}</p>` : ''}
            </div>

            <div style="text-align: center; margin-top: 30px;">
              <p style="color: #666;">Questions? Feel free to reach out:</p>
              <p style="color: #333; font-weight: bold; margin: 5px 0;">
                📧 <a href="mailto:hello@saurabhstudio.in" style="color: #007bff; text-decoration: none;">hello@saurabhstudio.in</a>
              </p>
              <p style="color: #333; font-weight: bold; margin: 5px 0;">
                📞 <a href="tel:+917768922151" style="color: #007bff; text-decoration: none;">+91 7768922151</a>
              </p>
            </div>

            <div style="text-align: center; margin-top: 30px; padding: 20px; background-color: #f0f0f0; border-radius: 8px;">
              <p style="margin: 0; color: #888; font-size: 14px;">
                Saurabh Studio - Capturing Your Beautiful Moments<br>
                Amalner
              </p>
            </div>
          </div>
        </div>
      `
    };

    // Send both emails
    await Promise.all([
      transporter.sendMail(adminEmailOptions),
      transporter.sendMail(clientEmailOptions)
    ]);

    res.status(200).json({
      success: true,
      message: 'Your inquiry has been sent successfully! We\'ll contact you within 48 hours.'
    });

  } catch (error) {
    console.error('Email sending error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send your inquiry. Please try again or contact us directly.'
    });
  }
};