import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { ComplaintForm } from '../../types';

export const generateComplaintPDF = async (
  data: ComplaintForm,
  referenceNumber: string
): Promise<string> => {
  const currentDate = new Date().toLocaleDateString('en-GB');

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;700&display=swap');

        body {
          font-family: 'Noto Sans Devanagari', Arial, sans-serif;
          max-width: 800px;
          margin: 0 auto;
          padding: 40px;
          line-height: 1.6;
          color: #333;
        }

        .header {
          text-align: center;
          margin-bottom: 30px;
          border-bottom: 2px solid #000;
          padding-bottom: 20px;
        }

        .header h1 {
          margin: 10px 0;
          font-size: 20px;
        }

        .header p {
          margin: 5px 0;
          font-size: 14px;
        }

        .ref-number {
          text-align: right;
          font-weight: bold;
          margin-bottom: 20px;
        }

        .section {
          margin-bottom: 25px;
        }

        .section-title {
          background: #f0f0f0;
          padding: 10px;
          font-weight: bold;
          font-size: 16px;
          margin-bottom: 15px;
        }

        .field {
          margin-bottom: 10px;
          display: flex;
        }

        .field-label {
          font-weight: bold;
          width: 200px;
          flex-shrink: 0;
        }

        .field-value {
          flex: 1;
        }

        .description {
          white-space: pre-wrap;
          border: 1px solid #ddd;
          padding: 15px;
          background: #f9f9f9;
          margin-top: 10px;
        }

        .footer {
          margin-top: 50px;
          padding-top: 20px;
          border-top: 1px solid #000;
        }

        .signature-block {
          margin-top: 60px;
          text-align: right;
        }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>नेपाल प्रहरी साइबर ब्यूरो</h1>
        <h1>Nepal Police Cyber Bureau</h1>
        <p>भोटाहिटी, काठमाडौं, नेपाल</p>
        <p>Bhotahity, Kathmandu, Nepal</p>
        <p>Phone: +977-01-5319044 | Email: cyberbureau@nepalpolice.gov.np</p>
      </div>

      <div class="ref-number">
        Reference No: ${referenceNumber}<br>
        Date: ${currentDate}
      </div>

      <p><strong>To,</strong></p>
      <p>
        The Chief<br>
        Cyber Bureau<br>
        Nepal Police<br>
        Bhotahity, Kathmandu
      </p>

      <p><strong>Subject: Complaint Regarding Cybercrime</strong></p>
      <p><strong>विषय: साइबर अपराध सम्बन्धी उजुरी</strong></p>

      <p>Respected Sir/Madam,</p>
      <p>I would like to submit this complaint regarding a cybercrime incident. Details are as follows:</p>

      <div class="section">
        <div class="section-title">1. Complainant Information (निवेदकको विवरण)</div>
        <div class="field">
          <div class="field-label">Full Name:</div>
          <div class="field-value">${data.complainant.fullName}</div>
        </div>
        <div class="field">
          <div class="field-label">Date of Birth:</div>
          <div class="field-value">${data.complainant.dateOfBirth}</div>
        </div>
        <div class="field">
          <div class="field-label">Gender:</div>
          <div class="field-value">${data.complainant.gender}</div>
        </div>
        <div class="field">
          <div class="field-label">${data.complainant.idType} Number:</div>
          <div class="field-value">${data.complainant.idNumber}</div>
        </div>
        <div class="field">
          <div class="field-label">Address:</div>
          <div class="field-value">
            ${data.complainant.municipality}, Ward ${data.complainant.wardNumber},
            ${data.complainant.district}, ${data.complainant.province}
          </div>
        </div>
        <div class="field">
          <div class="field-label">Phone:</div>
          <div class="field-value">${data.complainant.phoneNumber}</div>
        </div>
        <div class="field">
          <div class="field-label">Email:</div>
          <div class="field-value">${data.complainant.email}</div>
        </div>
        ${data.complainant.occupation ? `
        <div class="field">
          <div class="field-label">Occupation:</div>
          <div class="field-value">${data.complainant.occupation}</div>
        </div>
        ` : ''}
      </div>

      <div class="section">
        <div class="section-title">2. Incident Details (घटना विवरण)</div>
        <div class="field">
          <div class="field-label">Date of Incident:</div>
          <div class="field-value">${data.incident.dateOfIncident}</div>
        </div>
        ${data.incident.timeOfIncident ? `
        <div class="field">
          <div class="field-label">Time:</div>
          <div class="field-value">${data.incident.timeOfIncident}</div>
        </div>
        ` : ''}
        <div class="field">
          <div class="field-label">Crime Category:</div>
          <div class="field-value">${data.incident.crimeCategory}</div>
        </div>
        <div class="field">
          <div class="field-label">Platform/Medium:</div>
          <div class="field-value">${data.incident.platform}${data.incident.platformOther ? ` (${data.incident.platformOther})` : ''}</div>
        </div>
        <div class="field">
          <div class="field-label">Status:</div>
          <div class="field-value">${data.incident.isOngoing ? 'Ongoing' : 'Completed'}</div>
        </div>
        <div class="field">
          <div class="field-label">Description:</div>
        </div>
        <div class="description">${data.incident.description}</div>
      </div>

      ${data.suspect && (data.suspect.fullName || data.suspect.phoneNumber) ? `
      <div class="section">
        <div class="section-title">3. Suspect Information (संदिग्ध व्यक्तिको विवरण)</div>
        ${data.suspect.fullName ? `
        <div class="field">
          <div class="field-label">Name:</div>
          <div class="field-value">${data.suspect.fullName}</div>
        </div>
        ` : ''}
        ${data.suspect.phoneNumber ? `
        <div class="field">
          <div class="field-label">Phone:</div>
          <div class="field-value">${data.suspect.phoneNumber}</div>
        </div>
        ` : ''}
        ${data.suspect.email ? `
        <div class="field">
          <div class="field-label">Email:</div>
          <div class="field-value">${data.suspect.email}</div>
        </div>
        ` : ''}
        ${data.suspect.socialMediaUrl ? `
        <div class="field">
          <div class="field-label">Social Media:</div>
          <div class="field-value">${data.suspect.socialMediaUrl}</div>
        </div>
        ` : ''}
        ${data.suspect.address ? `
        <div class="field">
          <div class="field-label">Address:</div>
          <div class="field-value">${data.suspect.address}</div>
        </div>
        ` : ''}
      </div>
      ` : ''}

      ${data.financialLoss ? `
      <div class="section">
        <div class="section-title">4. Financial Loss Details (आर्थिक क्षतिको विवरण)</div>
        <div class="field">
          <div class="field-label">Amount Lost:</div>
          <div class="field-value">NPR ${data.financialLoss.amount.toLocaleString()}</div>
        </div>
        <div class="field">
          <div class="field-label">Transaction Date:</div>
          <div class="field-value">${data.financialLoss.dateOfTransaction}</div>
        </div>
        <div class="field">
          <div class="field-label">Transaction Method:</div>
          <div class="field-value">${data.financialLoss.transactionMethod}</div>
        </div>
        ${data.financialLoss.transactionId ? `
        <div class="field">
          <div class="field-label">Transaction ID:</div>
          <div class="field-value">${data.financialLoss.transactionId}</div>
        </div>
        ` : ''}
        ${data.financialLoss.bankWalletName ? `
        <div class="field">
          <div class="field-label">Bank/Wallet:</div>
          <div class="field-value">${data.financialLoss.bankWalletName}</div>
        </div>
        ` : ''}
      </div>
      ` : ''}

      ${data.evidence.length > 0 ? `
      <div class="section">
        <div class="section-title">5. Evidence Attached (प्रमाण संलग्न)</div>
        <ol>
          ${data.evidence.map(e => `<li>${e.label || e.name}</li>`).join('')}
        </ol>
      </div>
      ` : ''}

      <div class="footer">
        <p><strong>Prayer (निवेदन):</strong></p>
        <p>
          Therefore, I kindly request you to investigate the above-mentioned cybercrime incident
          and take necessary legal action against the perpetrator(s) as per the Electronic Transactions Act, 2063
          and other applicable laws of Nepal.
        </p>
        <p>
          अतः माथि उल्लेखित साइबर अपराधको सम्बन्धमा आवश्यक अनुसन्धान गरी इलेक्ट्रोनिक कारोबार ऐन, २०६३
          तथा अन्य प्रचलित नेपाल कानून बमोजिम कारबाही गरिदिनु हुन अनुरोध गर्दछु।
        </p>
      </div>

      <div class="signature-block">
        <p>
          <strong>Complainant (निवेदक)</strong><br><br><br>
          ___________________________<br>
          ${data.complainant.fullName}<br>
          ${data.complainant.phoneNumber}<br>
          Date: ${currentDate}
        </p>
      </div>
    </body>
    </html>
  `;

  try {
    const { uri } = await Print.printToFileAsync({
      html: htmlContent,
      base64: false
    });
    return uri;
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw error;
  }
};

export const sharePDF = async (uri: string): Promise<void> => {
  try {
    const canShare = await Sharing.isAvailableAsync();
    if (canShare) {
      await Sharing.shareAsync(uri);
    }
  } catch (error) {
    console.error('Error sharing PDF:', error);
    throw error;
  }
};
