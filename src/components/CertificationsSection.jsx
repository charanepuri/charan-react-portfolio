import React from "react";

export default function CertificationsSection({ certsData, onViewCertificate }) {
  return (
    <section id="certifications" className="section certifications">
      <h2>Certifications</h2>

      <div className="cert-list">
        {certsData.map((cert) => {
          const previewUrl = `https://drive.google.com/file/d/${cert.fileId}/preview`;
          const downloadUrl = `https://drive.google.com/uc?export=download&id=${cert.fileId}`;

          return (
            <div className="cert-item" key={cert.fileId}>
              <p className="cert-name">{cert.name}</p>
              <div className="cert-actions">
                <button className="btn" type="button" onClick={() => onViewCertificate(previewUrl, downloadUrl)}>
                  View
                </button>
                <a className="btn outline" href={downloadUrl} target="_blank" rel="noopener noreferrer">
                  Download
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}