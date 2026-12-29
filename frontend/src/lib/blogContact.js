const whatsapp = 'https://wa.me/916391123302';

export function getBlogWhatsAppUrl(post) {
  const message = post
    ? 'Hello Make You Kashi Trip, I was reading “' + post.title + '”. ' + post.enquiry
    : 'Namaste Make You Kashi Trip, I would like to enquire about a tour package.';
  return whatsapp + '?text=' + encodeURIComponent(message);
}
