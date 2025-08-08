// lib/parseFormData.js
import { IncomingForm } from "formidable";
import { Readable } from "stream";

// disable body parsing in route.js
export const config = {
  api: {
    bodyParser: false,
  },
};

export function parseForm(request) {
  return new Promise((resolve, reject) => {
    const form = new IncomingForm({ multiples: true });

    // Convert the Web API Request to Node.js IncomingMessage
    const chunks = [];
    request.body.getReader().read().then(function pump({ done, value }) {
      if (done) {
        const stream = Readable.from(Buffer.concat(chunks));
        form.parse(stream, (err, fields, files) => {
          if (err) return reject(err);
          resolve({ fields, files });
        });
        return;
      }
      chunks.push(value);
      return request.body.getReader().read().then(pump);
    });
  });
}
