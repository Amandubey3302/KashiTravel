const Package = require('../models/Package');

// Helper to slugify string
const slugify = (text) => {
  return text
    .toString()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-');
};

// @desc    Get all packages (with query filters)
// @route   GET /api/packages
// @access  Public
exports.getPackages = async (req, res, next) => {
  try {
    res.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
    const { featured, category, type, search, sort, page = 1, limit = 9 } = req.query;
    const pageNum = /^\d+$/.test(String(page)) && !Array.isArray(page) ? Number(page) : NaN;
    const limitNum = /^\d+$/.test(String(limit)) && !Array.isArray(limit) ? Number(limit) : NaN;
    const skip = (pageNum - 1) * limitNum;
    if (!Number.isSafeInteger(skip) || pageNum < 1 || limitNum < 1 || limitNum > 100) {
      return res.status(400).json({ success: false, message: 'Use a positive page and a limit from 1 to 100.' });
    }
    if (search !== undefined && typeof search !== 'string') {
      return res.status(400).json({ success: false, message: 'Search must be a single text value.' });
    }

    const filter = {};

    if (featured !== undefined) {
      filter.featured = featured === 'true';
    }

    if (typeof category === 'string' && category && category !== 'All') {
      filter.category = category;
    }

    if (typeof type === 'string' && type && type !== 'All') {
      filter.type = type;
    }

    const searchText = search?.trim();
    if (searchText) {
      const literal = searchText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.$or = [
        { name: { $regex: literal, $options: 'i' } },
        { destinations: { $regex: literal, $options: 'i' } },
        { overview: { $regex: literal, $options: 'i' } }
      ];
    }

    let query = Package.find(filter);

    if (sort === 'price-asc') {
      query = query.sort({ price: 1, _id: 1 });
    } else if (sort === 'price-desc') {
      query = query.sort({ price: -1, _id: -1 });
    } else if (sort === 'featured') {
      query = query.sort({ featured: -1, createdAt: -1, _id: -1 });
    } else {
      query = query.sort({ createdAt: -1, _id: -1 });
    }

    // Count and page data are independent, so fetch them concurrently.
    const [totalPackages, packages] = await Promise.all([
      Package.countDocuments(filter).exec(),
      query.skip(skip).limit(limitNum).exec()
    ]);

    res.status(200).json({
      success: true,
      count: packages.length,
      totalPackages: totalPackages,
      currentPage: pageNum,
      totalPages: Math.ceil(totalPackages / limitNum),
      packages
    });

  } catch (error) {
    next(error);
  }
};

// @desc    Get single package by slug
// @route   GET /api/packages/:slug
// @access  Public
exports.getPackageBySlug = async (req, res, next) => {
  try {
    res.set('Cache-Control', 'public, max-age=300, stale-while-revalidate=900');
    const { slug } = req.params;
    let pkg = await Package.findOne({ slug: slug.toLowerCase() });

    // Fallback if someone passed MongoDB ObjectId instead of slug
    if (!pkg && slug.match(/^[0-9a-fA-F]{24}$/)) {
      pkg = await Package.findById(slug);
    }

    if (!pkg) {
      res.set('Cache-Control', 'no-store');
      return res.status(404).json({
        success: false,
        message: `Package not found with identifier '${slug}'`
      });
    }

    res.status(200).json({
      success: true,
      package: pkg
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new package
// @route   POST /api/packages
// @access  Private (Admin)
exports.createPackage = async (req, res, next) => {
  try {
    const data = { ...req.body };

    // Auto-generate slug if missing
    if (!data.slug && data.name) {
      data.slug = slugify(data.name);
    } else if (typeof data.slug === 'string') {
      data.slug = slugify(data.slug);
    }

    // Ensure unique slug
    let existing = await Package.findOne({ slug: data.slug });
    if (existing) {
      data.slug = `${data.slug}-${Date.now().toString().slice(-4)}`;
    }

    // Parse destinations, included, excluded if passed as comma strings or arrays
    if (typeof data.destinations === 'string') {
      data.destinations = data.destinations.split(',').map((d) => d.trim()).filter(Boolean);
    }
    if (typeof data.included === 'string') {
      data.included = data.included.split('\n').map((i) => i.trim()).filter(Boolean);
    }
    if (typeof data.excluded === 'string') {
      data.excluded = data.excluded.split('\n').map((e) => e.trim()).filter(Boolean);
    }
    if (typeof data.images === 'string') {
      data.images = data.images.split(',').map((img) => img.trim()).filter(Boolean);
    }
    if (typeof data.highlights === 'string') {
      data.highlights = data.highlights.split('\n').map((h) => h.trim()).filter(Boolean);
    }
    if (data.price !== undefined) {
      if (typeof data.price === 'object' && data.price !== null) {
        data.price = Number(data.price.standard || data.price.budget || data.price.premium) || 0;
      } else {
        data.price = Number(data.price) || 0;
      }
    }

    const newPackage = await Package.create(data);

    res.status(201).json({
      success: true,
      message: 'Package created successfully',
      package: newPackage
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update package
// @route   PUT /api/packages/:id
// @access  Private (Admin)
exports.updatePackage = async (req, res, next) => {
  try {
    const { id } = req.params;
    const data = { ...req.body };

    if (typeof data.slug === 'string') {
      data.slug = slugify(data.slug);
    }

    if (data.price !== undefined) {
      if (typeof data.price === 'object' && data.price !== null) {
        data.price = Number(data.price.standard || data.price.budget || data.price.premium) || 0;
      } else {
        data.price = Number(data.price) || 0;
      }
    }

    const updatedPackage = await Package.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true
    });

    if (!updatedPackage) {
      return res.status(404).json({
        success: false,
        message: `Package not found with id ${id}`
      });
    }

    res.status(200).json({
      success: true,
      message: 'Package updated successfully',
      package: updatedPackage
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete package
// @route   DELETE /api/packages/:id
// @access  Private (Admin)
exports.deletePackage = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedPackage = await Package.findByIdAndDelete(id);

    if (!deletedPackage) {
      return res.status(404).json({
        success: false,
        message: `Package not found with id ${id}`
      });
    }

    res.status(200).json({
      success: true,
      message: 'Package deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

