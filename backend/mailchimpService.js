import mailchimp from '@mailchimp/mailchimp_marketing';

mailchimp.setConfig({
  apiKey: process.env.MAILCHIMP_API_KEY,
  server: process.env.MAILCHIMP_SERVER_PREFIX,
});

const FROM_EMAIL = process.env.MAILCHIMP_FROM_EMAIL;
const FROM_NAME = process.env.MAILCHIMP_FROM_NAME || 'Culture Holidays';
const LIST_ID = process.env.MAILCHIMP_LIST_ID;

const STATIC_EMAILS = [
  'haldarsupriya80@gmail.com',
  'haldarsupriya53@gmail.com',
  'haldarsupriya28@gmail.com',
  'haldargobinda22@gmail.com',
  'car23eer@gmail.com',
  
];

const buildTemplate = (subject, body) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: Arial, sans-serif; background: #f4f4f4; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 40px auto; background: #fff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
    .header { background: #007bff; color: #fff; padding: 24px 32px; font-size: 22px; font-weight: bold; }
    .body { padding: 32px; color: #333; font-size: 15px; line-height: 1.7; }
    .footer { background: #f0f0f0; text-align: center; padding: 16px; font-size: 12px; color: #888; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">${subject}</div>
    <div class="body">${body.replace(/\n/g, '<br/>')}</div>
    <div class="footer">${FROM_NAME} &mdash; All rights reserved &copy; ${new Date().getFullYear()}</div>
  </div>
</body>
</html>`;

const addMembersToList = async () => {
  const members = STATIC_EMAILS.map((email) => ({
    email_address: email,
    status: 'subscribed',
  }));
  const result = await mailchimp.lists.batchListMembers(LIST_ID, {
    members,
    update_existing: true,
  });
  if (result.error_count > 0) console.warn('Member errors:', JSON.stringify(result.errors));
  console.log(`Members ready: ${result.new_members.length + result.updated_members.length}`);
};

const createCampaign = async (subject) => {
  const campaign = await mailchimp.campaigns.create({
    type: 'regular',
    recipients: { list_id: LIST_ID },
    settings: {
      subject_line: subject,
      from_name: FROM_NAME,
      reply_to: FROM_EMAIL,
    },
  });
  console.log('Campaign created:', campaign.id);
  return campaign.id;
};

const setCampaignContent = async (campaignId, subject, body) => {
  await mailchimp.campaigns.setContent(campaignId, {
    html: buildTemplate(subject, body),
  });
  console.log('Content set.');
};

const sendCampaign = async (campaignId) => {
  await mailchimp.campaigns.send(campaignId);
  console.log('Campaign sent:', campaignId);
};

export const sendBulkEmail = async (subject, body) => {
  await addMembersToList();
  const campaignId = await createCampaign(subject);
  await setCampaignContent(campaignId, subject, body);
  await sendCampaign(campaignId);
  return { success: true, recipients: STATIC_EMAILS.length };
};
