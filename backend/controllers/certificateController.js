const asyncHandler = require("express-async-handler");
const Certificate = require("../models/Certificate");
const { uploadBufferToCloudinary, destroyCloudinaryAsset } = require("../config/cloudinary");

/**
 * @desc    Get all certificates
 * @route   GET /api/certificates
 * @access  Public
 */
const getCertificates = asyncHandler(async (req, res) => {
  const certificates = await Certificate.find().sort({ order: 1, completionDate: -1 });
  res.status(200).json({ success: true, count: certificates.length, data: certificates });
});

/**
 * @desc    Get a single certificate
 * @route   GET /api/certificates/:id
 * @access  Public
 */
const getCertificate = asyncHandler(async (req, res) => {
  const certificate = await Certificate.findById(req.params.id);
  if (!certificate) {
    res.status(404);
    throw new Error("Certificate not found");
  }
  res.status(200).json({ success: true, data: certificate });
});

/**
 * @desc    Create a certificate (expects multipart/form-data with "image" file,
 *          and optionally a "certificateFile" PDF)
 * @route   POST /api/certificates
 * @access  Private
 */
const createCertificate = asyncHandler(async (req, res) => {
  if (!req.files || !req.files.image) {
    res.status(400);
    throw new Error("A certificate preview image is required");
  }

  const imageResult = await uploadBufferToCloudinary(req.files.image[0].buffer, {
    folder: "honey-portfolio/certificates",
  });

  const certData = {
    ...req.body,
    skillsCovered:
      typeof req.body.skillsCovered === "string"
        ? JSON.parse(req.body.skillsCovered)
        : req.body.skillsCovered,
    image: { url: imageResult.secure_url, publicId: imageResult.public_id },
  };

  if (req.files.certificateFile && req.files.certificateFile[0]) {
    const fileResult = await uploadBufferToCloudinary(req.files.certificateFile[0].buffer, {
      folder: "honey-portfolio/certificates/files",
      resource_type: "auto",
    });
    certData.certificateFile = { url: fileResult.secure_url, publicId: fileResult.public_id };
  }

  const certificate = await Certificate.create(certData);
  res.status(201).json({ success: true, message: "Certificate added", data: certificate });
});

/**
 * @desc    Update a certificate
 * @route   PUT /api/certificates/:id
 * @access  Private
 */
const updateCertificate = asyncHandler(async (req, res) => {
  const certificate = await Certificate.findById(req.params.id);
  if (!certificate) {
    res.status(404);
    throw new Error("Certificate not found");
  }

  const fields = ["title", "organization", "completionDate", "description", "credentialUrl", "order"];
  fields.forEach((field) => {
    if (req.body[field] !== undefined) certificate[field] = req.body[field];
  });

  if (req.body.skillsCovered !== undefined) {
    certificate.skillsCovered =
      typeof req.body.skillsCovered === "string"
        ? JSON.parse(req.body.skillsCovered)
        : req.body.skillsCovered;
  }

  if (req.files?.image?.[0]) {
    if (certificate.image?.publicId) await destroyCloudinaryAsset(certificate.image.publicId);
    const imageResult = await uploadBufferToCloudinary(req.files.image[0].buffer, {
      folder: "honey-portfolio/certificates",
    });
    certificate.image = { url: imageResult.secure_url, publicId: imageResult.public_id };
  }

  if (req.files?.certificateFile?.[0]) {
    if (certificate.certificateFile?.publicId) {
      await destroyCloudinaryAsset(certificate.certificateFile.publicId, "raw");
    }
    const fileResult = await uploadBufferToCloudinary(req.files.certificateFile[0].buffer, {
      folder: "honey-portfolio/certificates/files",
      resource_type: "auto",
    });
    certificate.certificateFile = { url: fileResult.secure_url, publicId: fileResult.public_id };
  }

  await certificate.save();
  res.status(200).json({ success: true, message: "Certificate updated", data: certificate });
});

/**
 * @desc    Delete a certificate (also removes its Cloudinary assets)
 * @route   DELETE /api/certificates/:id
 * @access  Private
 */
const deleteCertificate = asyncHandler(async (req, res) => {
  const certificate = await Certificate.findById(req.params.id);
  if (!certificate) {
    res.status(404);
    throw new Error("Certificate not found");
  }

  if (certificate.image?.publicId) await destroyCloudinaryAsset(certificate.image.publicId);
  if (certificate.certificateFile?.publicId) {
    await destroyCloudinaryAsset(certificate.certificateFile.publicId, "raw");
  }

  await certificate.deleteOne();
  res.status(200).json({ success: true, message: "Certificate deleted" });
});

module.exports = {
  getCertificates,
  getCertificate,
  createCertificate,
  updateCertificate,
  deleteCertificate,
};
