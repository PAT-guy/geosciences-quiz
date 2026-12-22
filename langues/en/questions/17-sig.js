QDB_EN[17] = {
  "0": [
    {
      "tid": 17,
      "lvl": 0,
      "idx": 0,
      "uid": "en-17-001",
      "q": "The spatial resolution of a satellite sensor is:",
      "opts": [
        "The frequency at which the satellite passes back over the same site (temporal resolution)",
        "The number of spectral bands recorded simultaneously by the sensor",
        "The precision of image georeferencing after geometric correction",
        "The ability to distinguish spatial ground detail, related to sensor response and sampling"
      ],
      "c": 3,
      "e": "Pixel size is a sampling interval. Effective resolution also depends on optical response, contrast, noise and processing; detecting an object differs from resolving it."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 27,
      "uid": "en-17-028",
      "q": "Geological mapping by remote sensing in arid areas is facilitated by:",
      "opts": [
        "The presence of dense vegetation serving as a lithological indicator",
        "Limited vegetation exposes the rocks to direct observation",
        "High soil moisture darkens the rocks",
        "The systematic proximity of coastal areas and their sediments"
      ],
      "c": 1,
      "e": "In desert areas, outcrops are directly visible and VNIR/SWIR spectral signatures allow lithological mapping."
    },
    {
      "uid": "en-17-041",
      "q": "The electromagnetic radiation used by passive optical sensors originates mainly from:",
      "opts": [
        "The reflection of solar radiation by the Earth's surface",
        "Direct emission from the sensor itself toward the observed surface",
        "Radio waves emitted by ground stations",
        "Emission from the Earth's magnetic field detected by the satellite"
      ],
      "c": 0,
      "e": "A passive optical sensor measures solar radiation reflected by surfaces, unlike an active sensor, which emits its own signal."
    },
    {
      "uid": "en-17-042",
      "q": "What distinguishes an active sensor from a passive sensor in remote sensing?",
      "opts": [
        "An active sensor measures reflected sunlight, unlike a passive sensor, which emits a pulse",
        "An active sensor moves along an orbit, unlike a passive sensor, which stays on the ground",
        "An active sensor emits its own signal and measures the return, unlike a passive sensor",
        "An active sensor records visible colors, unlike a passive sensor, which records radar echoes"
      ],
      "c": 2,
      "e": "Radar and LiDAR are active sensors (they emit a wave and measure the return); optical cameras are passive."
    },
    {
      "uid": "en-17-043",
      "q": "On a topographic map, contour lines connect:",
      "opts": [
        "Points of equal ground temperature",
        "Points of the same rock type",
        "Points of equal slope",
        "Points of equal elevation"
      ],
      "c": 3,
      "e": "A contour line (isohypse) connects all points of equal elevation, making it possible to represent relief in two dimensions."
    },
    {
      "uid": "en-17-044",
      "q": "A map scale of 1:25,000 means that:",
      "opts": [
        "The map covers an area of 25,000 km²",
        "1 cm on the map corresponds to 25,000 cm on the ground",
        "1 km on the map corresponds to 25,000 m on the ground",
        "The map was last updated 25,000 days ago"
      ],
      "c": 1,
      "e": "A scale of 1:25,000 is a reduction ratio: 1 unit on the map represents 25,000 identical units on the ground, i.e. 250 m for every 1 cm."
    },
    {
      "uid": "en-17-045",
      "q": "The electromagnetic spectrum used in remote sensing extends, in order of increasing wavelength, as follows:",
      "opts": [
        "Ultraviolet, visible, infrared, microwave",
        "Infrared, visible, ultraviolet, microwave",
        "Microwave, visible, ultraviolet, infrared",
        "Visible, ultraviolet, infrared, microwave"
      ],
      "c": 0,
      "e": "In order of increasing wavelength: ultraviolet, visible, infrared (near, mid, thermal), then microwave."
    },
    {
      "uid": "en-17-048",
      "q": "A pixel of a digital satellite image represents:",
      "opts": [
        "A fixed unit of length imposed by the image's export format",
        "The smallest unit of the image, carrying a radiometric value",
        "An urban area automatically recognized by an image classification algorithm",
        "The digitized outline of a geological object traced on the topographic map"
      ],
      "c": 1,
      "e": "The pixel (\"picture element\") is the basic unit of a digital image; its ground size defines the sensor's spatial resolution."
    },
    {
      "uid": "en-17-049",
      "q": "In an aerial photograph, stereoscopic vision of relief is obtained through:",
      "opts": [
        "The digital enlargement of a vertical photograph taken at very high altitude",
        "The high radiometric resolution of the film used at the time of image capture",
        "The comparison of two overlapping photographs taken from different angles",
        "The analysis of natural colors in a photograph taken at sunrise"
      ],
      "c": 2,
      "e": "Two partially overlapping photographs, each viewed by one eye, recreate a three-dimensional view (stereoscopic parallax), similar to human binocular vision. Detail: The comparison of two overlapping photographs taken from different angles (parallax effect)."
    },
    {
      "uid": "en-17-050",
      "q": "In GIS, the position of a point on the Earth's surface is most often located by:",
      "opts": [
        "Its latitude and longitude, angles measured from the equator and the Greenwich meridian",
        "Its spatial resolution and temporal resolution, set by the sensor used",
        "Its height and width expressed as a number of pixels on screen",
        "The wavelength and frequency of the electromagnetic signal received by the sensor"
      ],
      "c": 0,
      "e": "Latitude (angle relative to the equator) and longitude (angle relative to the Greenwich meridian) locate a point on the Earth's surface."
    }
  ],
  "1": [
    {
      "tid": 17,
      "lvl": 0,
      "idx": 1,
      "uid": "en-17-002",
      "q": "The NDVI index is calculated as:",
      "opts": [
        "(NIR − Red) / (NIR + Red)",
        "(Red − NIR) / (Red + NIR)",
        "(NIR − Green) / (NIR + Green)",
        "(Blue − Red) / (Blue + Red)"
      ],
      "c": 0,
      "e": "NDVI exploits red-band absorption by chlorophyll and the strong near-infrared reflectance of healthy vegetation."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 2,
      "uid": "en-17-003",
      "q": "The UTM/WGS84 projection is used because:",
      "opts": [
        "It preserves surface area worldwide within a single continuous system, without division into zones",
        "It locally preserves angles and limits distortion within each zone",
        "It preserves areas and shows the whole globe as a single block without zones",
        "It preserves distances between all points and removes scale variation"
      ],
      "c": 1,
      "e": "UTM is a conformal projection divided into zones, generally 6° wide. It does not preserve areas."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 3,
      "uid": "en-17-004",
      "q": "Synthetic aperture radar (SAR) has the advantage of:",
      "opts": [
        "Operating day and night and through cloud cover, thanks to microwave wavelengths",
        "Offering spectral resolution superior to that of conventional multispectral optical sensors",
        "Requiring far less transmission power than passive optical sensors",
        "Measuring natural color and surface temperature with visible wavelengths"
      ],
      "c": 0,
      "e": "Microwaves (C, L, X bands) penetrate clouds and operate independently of sunlight."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 4,
      "uid": "en-17-005",
      "q": "In a GIS, a shapefile (.shp) is a data format that is:",
      "opts": [
        "Raster, i.e., a regular grid of pixels each carrying a value",
        "Raster: regular cells that each hold a value",
        "Spreadsheet: rows of data without geometry",
        "Vector: geometric entities associated with attributes"
      ],
      "c": 3,
      "e": "A shapefile stores vector geometric entities and their associated attributes (Esri format). Detail: Vector: geometric entities (points, lines, polygons) associated with attributes."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 5,
      "uid": "en-17-006",
      "q": "The thermal (thermal infrared) spectral band of a satellite measures:",
      "opts": [
        "Vegetation reflectance in the visible and near-infrared domain",
        "Soil moisture content measured by passive microwaves",
        "Thermal radiation emitted by the land surface, yielding its temperature",
        "Absorption of atmospheric CO₂ within the air column traversed"
      ],
      "c": 2,
      "e": "TIR (~8–14 µm) measures the thermal emission of surfaces to map land surface temperature (LST)."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 7,
      "uid": "en-17-008",
      "q": "Airborne LiDAR produces:",
      "opts": [
        "Multispectral images acquired passively in the visible and near-infrared",
        "Surface temperature maps derived from emitted thermal radiation",
        "A point cloud used to construct terrain and surface models",
        "Magnetic susceptibility maps useful for subsurface prospecting"
      ],
      "c": 2,
      "e": "LiDAR measures the return time of laser pulses to create high-precision elevation models (~10–20 cm)."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 8,
      "uid": "en-17-009",
      "q": "The difference between raster and vector data in a GIS is:",
      "opts": [
        "Raster represents discrete geometric entities; vector is a grid of cells each carrying a value",
        "Raster is a table of attributes without location; vector is a photograph with geographic coordinates",
        "Raster is a grid of cells each carrying a value; vector represents discrete geometric entities",
        "Raster is a map drawn on paper; vector is the same map after scanning at high resolution"
      ],
      "c": 2,
      "e": "Raster suits continuous data (DTM, satellite imagery); vector suits discrete entities (roads, faults, land parcels)."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 9,
      "uid": "en-17-010",
      "q": "The RGB color composite of a Landsat satellite image often uses:",
      "opts": [
        "NIR-Red-Green, which highlights healthy vegetation in bright red",
        "Blue-Green-Red, a natural-color composite close to human perception",
        "Thermal-NIR-Red, used for surface energy balance studies",
        "Blue-Green-Thermal, which shows healthy vegetation in black"
      ],
      "c": 0,
      "e": "The 4-3-2 composite (NIR-Red-Green) is standard for vegetation analysis, where healthy plants appear bright red. Detail: NIR-Red-Green (false color), which highlights healthy vegetation in bright red."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 13,
      "uid": "en-17-014",
      "q": "A satellite's temporal resolution controls:",
      "opts": [
        "The frequency with which a given location is re-imaged, i.e., the revisit interval",
        "The ground size of pixels recorded by the sensor",
        "The total number of spectral bands of the sensor",
        "The ground size of the smallest visible detail, that is, pixel dimension"
      ],
      "c": 0,
      "e": "Sentinel-2 revisits about every 5 days (2 satellites), Landsat every 16 days. Crucial for monitoring temporal phenomena."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 17,
      "uid": "en-17-018",
      "q": "Change detection in a GIS compares:",
      "opts": [
        "Sensors on the same date",
        "Images from different dates to detect changes",
        "Current vegetation with historically mapped land use",
        "Raster and vector data acquired on the same date"
      ],
      "c": 1,
      "e": "Change detection (subtraction, ratioing, NDVI differencing) is crucial for monitoring land use, landslides, and floods."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 23,
      "uid": "en-17-024",
      "q": "A DSM differs from a DTM in that:",
      "opts": [
        "A DSM represents bare ground, whereas a DTM includes surface objects",
        "The DSM excludes vegetation and buildings",
        "The DSM represents the ocean floor",
        "A DSM includes surface objects, whereas a DTM represents bare ground"
      ],
      "c": 3,
      "e": "The DSM (LiDAR first return) includes everything above ground level; the DTM (last return + filtering) retains only the ground topography."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 35,
      "uid": "en-17-036",
      "q": "The Sentinel constellation (Copernicus Programme) is unique because:",
      "opts": [
        "Commercial images sold on demand by operators",
        "Gravity and magnetic observations of the deep Earth",
        "Widely accessible optical and radar observations",
        "Very-high-resolution images acquired from aircraft"
      ],
      "c": 2,
      "e": "Copernicus (ESA/EU) offers Sentinel-1 (SAR), 2 (optical), 3 (altimetry/LST), and 5P (atmosphere), all with free open access."
    },
    {
      "uid": "en-17-046",
      "q": "A satellite in a sun-synchronous polar orbit, like those used for Earth observation, is characterized by:",
      "opts": [
        "A fixed position permanently above the same point on the equator",
        "A fixed position above the same point on the equator throughout the day",
        "Passes at approximately constant local solar time along repeated tracks",
        "A fixed altitude of 36,000 km, as with geostationary weather satellites"
      ],
      "c": 2,
      "e": "Orbital-plane precession follows the Sun’s apparent annual motion. This does not mean every location is observed on every orbit or under identical conditions."
    },
    {
      "uid": "en-17-047",
      "q": "What principle underlies GNSS positioning?",
      "opts": [
        "Measurement of magnetic field intensity and estimation of receiver altitude",
        "The color of the ground as observed by an onboard optical sensor",
        "The local variation of the Earth's magnetic field, continuously measured at the ground",
        "Pseudorange measurements to several satellites and estimation of receiver clock offset"
      ],
      "c": 3,
      "e": "GNSS positioning uses distances inferred from propagation times, rather than angular triangulation. Four satellites can in principle resolve three coordinates and receiver clock offset."
    }
  ],
  "2": [
    {
      "tid": 17,
      "lvl": 0,
      "idx": 6,
      "uid": "en-17-007",
      "q": "SAR interferometry (InSAR) is used in geology to:",
      "opts": [
        "Map vegetation cover from the texture of the radar signal",
        "Measure the surface temperature of lakes and inland water bodies",
        "Detect groundwater table depth below the surface",
        "Track surface displacement from radar phase differences"
      ],
      "c": 3,
      "e": "The phase difference between two SAR images allows ground displacement to be measured at the millimeter scale."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 10,
      "uid": "en-17-011",
      "q": "Atmospheric correction of a satellite image is necessary in order to:",
      "opts": [
        "Correct geometric distortion caused by relief and viewing angle",
        "Estimate ground reflectance without the atmospheric effect",
        "Artificially improve the sensor's spatial resolution",
        "Merge raster and vector data for the same territory"
      ],
      "c": 1,
      "e": "Without atmospheric correction (Rayleigh scattering, water-vapor absorption), spectral values do not represent true surface reflectance."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 11,
      "uid": "en-17-012",
      "q": "The MNDWI index is used to:",
      "opts": [
        "Measure forest biomass from the leaf area index",
        "Map clay minerals from their SWIR absorption bands",
        "Detect recently burned areas by their spectral signature",
        "Detect water by combining green and SWIR"
      ],
      "c": 3,
      "e": "MNDWI amplifies the water signal and suppresses noise from built-up areas, useful for mapping floods and wetlands."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 12,
      "uid": "en-17-013",
      "q": "Supervised classification in remote sensing requires:",
      "opts": [
        "Field measurements of wind speed, collected by the user, to calibrate the sensor",
        "Training areas representative of each class, defined by the user, to calibrate the algorithm",
        "A digital terrain model previously corrected and resampled to the image resolution",
        "Images from each season distributed by the algorithm, to guess the class names"
      ],
      "c": 1,
      "e": "Supervised classification (maximum likelihood, SVM, Random Forest) learns from labeled training pixels."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 16,
      "uid": "en-17-017",
      "q": "Orthorectification of a satellite image uses:",
      "opts": [
        "A vegetation model and a temperature measurement",
        "An atmospheric model and a cloud image",
        "An artificial increase in the sensor's onboard radiometric integration time",
        "A DTM and ground control points to correct relief distortions"
      ],
      "c": 3,
      "e": "Orthorectification corrects distortions caused by relief and acquisition geometry to produce an orthorectified image."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 18,
      "uid": "en-17-019",
      "q": "The radiometric resolution of a sensor (8-bit, 12-bit) determines:",
      "opts": [
        "The ground size of the pixels projected by the acquiring sensor",
        "The number of digital signal levels",
        "The total number of spectral bands recorded by the sensor",
        "The geometric precision of the final image's georeferencing"
      ],
      "c": 1,
      "e": "An 8-bit sensor distinguishes 256 levels; a 12-bit sensor distinguishes 4096. Crucial for detecting subtle spectral variations."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 19,
      "uid": "en-17-020",
      "q": "The pansharpening fusion method combines:",
      "opts": [
        "A fine panchromatic image with a coarser multispectral image",
        "Two SAR radar images acquired with different polarizations over the same area",
        "Altimetric LiDAR data combined with separate thermal surface data",
        "Optical images from two different satellites but of identical resolution"
      ],
      "c": 0,
      "e": "Examples: Brovey, IHS, Gram-Schmidt. This yields multispectral data at panchromatic resolution (e.g., SPOT: 1.5 m PAN + 6 m MS)."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 20,
      "uid": "en-17-021",
      "q": "Hyperspectral spectroscopy differs from multispectral imaging in that it offers:",
      "opts": [
        "Better spatial resolution, allowing smaller objects to be distinguished",
        "Many narrow contiguous spectral bands",
        "Better temporal resolution thanks to more frequent revisits",
        "The use of active sensors such as synthetic aperture radar"
      ],
      "c": 1,
      "e": "Hyperspectral sensors (AVIRIS, PRISMA, DESIS) acquire continuous spectra (~5 nm resolution), enabling fine-scale mineralogical mapping."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 26,
      "uid": "en-17-027",
      "q": "The DEM derived from SRTM has a resolution of:",
      "opts": [
        "An elevation model whose spacing and accuracy depend on product and terrain",
        "1 m horizontally, comparable to an airborne LiDAR survey",
        "A geological model whose layer ages and thicknesses depend on the boreholes used",
        "100 m horizontally, with a stated vertical accuracy of 1 m"
      ],
      "c": 0,
      "e": "Common SRTM products notably have approximately 30 m spacing. Horizontal spacing is not vertical accuracy, which varies with relief and cover."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 34,
      "uid": "en-17-035",
      "q": "The FAIR concept applied to remote sensing data implies:",
      "opts": [
        "Making open geospatial data available with standard metadata",
        "Filtered, aggregated, printed, and archived data",
        "Maximally compressing raster data to reduce storage volume",
        "Exclusive and systematic use of closed proprietary file formats"
      ],
      "c": 0,
      "e": "FAIR data are indexed, accessible via API, in standardized formats (GeoTIFF, NetCDF) with complete metadata."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 38,
      "uid": "en-17-039",
      "q": "Estimating flooded areas by SAR relies on:",
      "opts": [
        "The strong diffuse backscatter of calm water, brighter than land and hidden by clouds",
        "The surface water temperature, measured in the thermal infrared domain",
        "The low specular backscatter of calm water, detectable even under clouds",
        "The systematic presence of floating aquatic vegetation detected at the surface"
      ],
      "c": 2,
      "e": "Smooth water shows near-zero SAR backscatter (specular reflection) — ideal for mapping floods under cloud cover (Sentinel-1, C-band)."
    },
    {
      "uid": "en-17-051",
      "q": "The MSI sensor on Sentinel-2 notably acquires the blue, green, red, and near-infrared bands at a spatial resolution of:",
      "opts": [
        "60 m",
        "20 m",
        "10 m",
        "5 m"
      ],
      "c": 2,
      "e": "The blue (B2), green (B3), red (B4), and NIR (B8) bands of Sentinel-2 are acquired at 10 m; six red-edge/SWIR bands are at 20 m, and three atmospheric bands are at 60 m."
    },
    {
      "uid": "en-17-052",
      "q": "In geodesy, the geoid is defined as:",
      "opts": [
        "The equipotential surface of the Earth's gravity field, close to mean sea level",
        "A mathematical ellipsoid of revolution globally approximating the shape of the Earth",
        "The map projection system used for the UTM kilometric grid",
        "The actual topographic surface of the terrain, including all visible relief"
      ],
      "c": 0,
      "e": "The geoid is an irregular physical surface defined by gravity, used as the reference for elevations, distinct from the mathematical ellipsoid (WGS84) used for horizontal coordinates."
    },
    {
      "uid": "en-17-053",
      "q": "A geodetic datum (e.g., WGS84, NTF) defines:",
      "opts": [
        "The number of spectral bands and the ground resolution of a sensor",
        "The exact number of spectral bands available on a given sensor",
        "The orbital revisit frequency of a satellite over the same area",
        "The reference ellipsoid and its position relative to Earth's center"
      ],
      "c": 3,
      "e": "The datum fixes the reference ellipsoid and its geocentric or local anchoring; data not aligned to the same datum can show offsets of several tens to hundreds of meters."
    },
    {
      "uid": "en-17-054",
      "q": "In vector GIS, topology describes:",
      "opts": [
        "The pixel size associated with each geometric feature digitized in the GIS software",
        "Adjacency, connectivity and containment",
        "The map projection system chosen for displaying the map on screen or in print",
        "The radiometric resolution of the sensors used to originally digitize the features"
      ],
      "c": 1,
      "e": "Topology ensures, for example, that two adjacent polygons share exactly the same boundary, or that a road network is connected, which a simple list of coordinates does not guarantee."
    },
    {
      "uid": "en-17-055",
      "q": "When resampling a raster image, the nearest neighbor method:",
      "opts": [
        "Computes a weighted average of the 16 nearest neighboring pixels of the target pixel",
        "Interpolates a smoothed value from the 4 nearest surrounding pixels",
        "Assigns each pixel the exact value of the nearest source pixel, without interpolation",
        "Necessarily requires an associated digital elevation model to work correctly"
      ],
      "c": 2,
      "e": "Nearest neighbor does not create new values (unlike bilinear or cubic resampling), which is preferable for categorical data (classification, land cover)."
    },
    {
      "uid": "en-17-056",
      "q": "Spatial interpolation by kriging, used for example to generate a DEM from elevation points, differs from IDW (inverse distance weighting) in that it:",
      "opts": [
        "Relies on a statistical variogram model of spatial variance to weight neighbors",
        "Relies on a fixed inverse power of distance to weight neighbors",
        "Relies on the value of the nearest point to fill each cell",
        "Relies on a triangulated network to interpolate linearly within facets"
      ],
      "c": 0,
      "e": "Kriging is a geostatistical method that uses a variogram to estimate spatial autocorrelation, providing an optimal estimate and a measure of uncertainty, unlike the purely deterministic IDW."
    },
    {
      "uid": "en-17-057",
      "q": "To enable stereoscopic restitution of aerial photographs, the usual longitudinal overlap between two successive photographs is on the order of:",
      "opts": [
        "about 5%",
        "About 95%",
        "about 20%",
        "about 60%"
      ],
      "c": 3,
      "e": "A longitudinal overlap of about 60% (and a lateral overlap of about 20-30%) ensures a sufficient stereoscopic overlap zone between successive photographs for relief restitution."
    },
    {
      "uid": "en-17-058",
      "q": "In GIS spatial analysis, a buffer operation around a river makes it possible to:",
      "opts": [
        "Automatically classify land cover within a band close to the watercourse",
        "Generate a polygon at constant distance around the river",
        "Automatically correct the topological geometry of a poorly digitized river",
        "Convert the river's vector data into equivalent raster data"
      ],
      "c": 1,
      "e": "A buffer creates a zone of influence of defined width around a feature (point, line, polygon), commonly used to delineate regulatory zones (e.g., buffer strips along watercourses)."
    },
    {
      "uid": "en-17-059",
      "q": "Digitizing a paper geological map consists of:",
      "opts": [
        "Acquiring new satellite data to replace the existing map",
        "Print the mapped boundaries at a larger scale",
        "Converting the mapped boundaries into georeferenced vector features",
        "Transforming a scanned raster image into a digital elevation model"
      ],
      "c": 2,
      "e": "Digitization converts the traced lines of a scanned map into georeferenced vector objects (geological contacts, faults) that can be analyzed and cross-referenced with other GIS layers."
    },
    {
      "uid": "en-17-060",
      "q": "Georeferencing a scanned map in GIS software consists of:",
      "opts": [
        "Modifying the native radiometric resolution of the scanned image before its integration",
        "Automatically applying a standard atmospheric correction to the scanned image",
        "Reclassifying all the colors of the image according to a standardized color palette",
        "Assigning it a coordinate system by aligning it to known control points"
      ],
      "c": 3,
      "e": "Georeferencing associates image pixels with known ground coordinates via control points, allowing its integration into a GIS coordinate system."
    }
  ],
  "3": [
    {
      "tid": 17,
      "lvl": 0,
      "idx": 14,
      "uid": "en-17-015",
      "q": "SWIR (1.5–2.5 µm) is particularly useful in geology for:",
      "opts": [
        "Measuring surface temperature from thermal radiation emitted by the ground",
        "Discriminate clays, hydrothermal minerals, and carbonates by their absorption bands",
        "Detecting chlorophyllous vegetation through its strong near-infrared reflectance",
        "Mapping the extent of water bodies through their very low spectral reflectance"
      ],
      "c": 1,
      "e": "Clays (kaolinite, smectite), carbonates, and hydrothermal minerals have diagnostic SWIR signatures."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 15,
      "uid": "en-17-016",
      "q": "Principal component analysis (PCA) in remote sensing is used to:",
      "opts": [
        "Automatically classify images without training data",
        "Correct topographic effects related to rugged relief",
        "Fuse LiDAR data with multispectral optical imagery",
        "Reduce correlations between spectral bands"
      ],
      "c": 3,
      "e": "PCA compresses multispectral information: the first components concentrate the useful variance and reveal the major spectral variations."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 21,
      "uid": "en-17-022",
      "q": "The Random Forest algorithm is popular for remote sensing classification because:",
      "opts": [
        "It combines many decision trees, which reduces overfitting compared to a single tree",
        "It remains the single fastest classification algorithm in pure computation time",
        "It fits a regression line to two bands, which avoids the need for training data",
        "It grows one very deep decision tree, which guarantees error-free classification"
      ],
      "c": 0,
      "e": "Random Forest aggregates hundreds of trees (bagging + random variable selection) for robustness superior to simple classifiers."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 22,
      "uid": "en-17-023",
      "q": "InSAR coherence (γ) measures:",
      "opts": [
        "The total ground deformation measured between two successive satellite passes",
        "The maximum spatial resolution achievable by the onboard radar sensor",
        "The complex correlation between two SAR acquisitions",
        "The radiometric surface temperature measured in the microwave band used"
      ],
      "c": 2,
      "e": "Low coherence can result from surface change, vegetation, geometry or noise. Alone, it does not prove a physical ground-surface change."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 24,
      "uid": "en-17-025",
      "q": "The SAVI index was introduced because:",
      "opts": [
        "NDVI does not work correctly over snow-covered surfaces",
        "It reduces the influence of soil brightness on vegetation estimates",
        "NDVI is invalid in the thermal infrared domain",
        "NDVI systematically confuses vegetation with water surfaces"
      ],
      "c": 1,
      "e": "On bare soil, NDVI is biased by soil reflectance. SAVI (standard L=0.5) corrects for this effect in arid areas."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 29,
      "uid": "en-17-030",
      "q": "Time-series analysis in remote sensing makes it possible to:",
      "opts": [
        "Detect phenological changes, disturbances, and trends over several decades",
        "Artificially improve, after the fact, the native spatial resolution of the sensors used",
        "The shape of buildings in an isolated image",
        "The depth of basement beneath sediments"
      ],
      "c": 0,
      "e": "Time series (Landsat since 1972, MODIS since 2000) reveal trends in vegetation, snow cover, and land surface temperature. Detail: Detect phenological changes, disturbances (fires, deforestation), and trends over several decades."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 31,
      "uid": "en-17-032",
      "q": "The concept of a digital twin of the Earth's surface combines:",
      "opts": [
        "Observations and models updated to represent a territory",
        "Printed maps and standard legends describing a territory",
        "Archive images and historical accounts of a territory",
        "Physical scale models and relief maps of a territory"
      ],
      "c": 0,
      "e": "The Earth's digital twin (e.g., the EU's Destination Earth) integrates real-time, historical, and predictive models for environmental monitoring."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 36,
      "uid": "en-17-037",
      "q": "Estimating forest biomass by remote sensing mainly uses:",
      "opts": [
        "Radar, LiDAR, and optical measurements",
        "Magnetic, gravity and seismic measurements",
        "Bathymetry, tide and current records",
        "Thermal images of chimneys and rooftops"
      ],
      "c": 0,
      "e": "L-band penetrates the canopy and is sensitive to biomass; LiDAR measures height and structure; their combination improves estimates."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 37,
      "uid": "en-17-038",
      "q": "SAR-optical data fusion is advantageous because:",
      "opts": [
        "It turns radar backscatter into true-color images of the ground",
        "It doubles the number of satellites observing the same area",
        "It combines spectral information with sensitivity to structure",
        "It removes the need for geometric alignment between images"
      ],
      "c": 2,
      "e": "The complementarity of SAR (cloud penetration, 3D geometry) and optical imagery (spectral discrimination) improves land-cover and soil-moisture mapping."
    },
    {
      "uid": "en-17-061",
      "q": "The Structure-from-Motion (SfM) technique, used to process drone photographs, makes it possible to reconstruct a 3D point cloud by:",
      "opts": [
        "Measuring the round-trip travel time of a laser beam reflected off the surface",
        "Combining two radar images acquired on different dates over the same area",
        "Matching homologous points between overlapping photographs",
        "Applying a standard atmospheric correction to the optical images before their final assembly"
      ],
      "c": 2,
      "e": "SfM (e.g., Agisoft Metashape, Pix4D software) detects and matches feature points between images to simultaneously solve for the 3D geometry of the scene and the camera parameters."
    },
    {
      "uid": "en-17-062",
      "q": "Filtering a LiDAR point cloud to separate \"ground\" points from \"vegetation/building\" points typically relies on:",
      "opts": [
        "Local geometry algorithms identifying a continuous ground surface",
        "The precise wavelength of the laser beam used during airborne acquisition",
        "Color measurements identifying green vegetation",
        "The standard atmospheric correction applied to the laser return signal"
      ],
      "c": 0,
      "e": "Algorithms such as progressive TIN densification or morphological filters iteratively identify the points forming a plausible continuous ground surface, separated from elevated objects (buildings, canopy). Detail: Local geometry algorithms (e.g., progressive TIN) identifying a continuous ground surface."
    },
    {
      "uid": "en-17-063",
      "q": "Speckle, a characteristic noise of SAR radar images, is usually reduced by:",
      "opts": [
        "The addition of a thermal band measuring ground temperature",
        "Systematically increasing the carrier frequency of the radar sensor used",
        "The conversion of the radar image to natural colors",
        "Applying adaptive filters that exploit the local statistics of the signal"
      ],
      "c": 3,
      "e": "Speckle results from coherent interference between elementary scatterers within a radar pixel; adaptive filters (Lee, Frost, Gamma-MAP) exploiting local statistics reduce this multiplicative noise, involving a trade-off between resolution and smoothing. Detail: Applying adaptive filters (e.g., Lee, Frost) that exploit the local statistics of the signal."
    },
    {
      "uid": "en-17-064",
      "q": "Linear spectral unmixing in hyperspectral remote sensing assumes that:",
      "opts": [
        "The spectrum of each pixel corresponds to a pure material chosen at random from neighboring spectra",
        "The spectrum of each pixel is a linear combination of a few pure spectra (endmembers) that it contains",
        "The spectrum of each pixel is that of one pure material (endmember), selected at random from a library",
        "The spectrum of each pixel is the product of the temperature and elevation of the observed terrain"
      ],
      "c": 1,
      "e": "The linear mixing model estimates the areal fractions of pure materials (endmembers) composing each \"mixed\" pixel, useful for mapping minerals at sub-pixel proportions."
    },
    {
      "uid": "en-17-065",
      "q": "Object-based image analysis (OBIA), compared to pixel-by-pixel classification, offers the advantage of:",
      "opts": [
        "Classify each pixel from its isolated value, without considering shape or neighborhood",
        "Systematically ignoring the texture information present in the processed image",
        "Classifies segments using their shape, texture and context",
        "Necessarily requiring SAR radar data in addition to optical data"
      ],
      "c": 2,
      "e": "OBIA first groups pixels into objects (segmentation), then classifies these objects based on spectral, textural, geometric, and contextual criteria, reducing the \"salt and pepper\" effect of pixel-by-pixel classification on very high resolution images."
    },
    {
      "uid": "en-17-066",
      "q": "For landslide susceptibility mapping from a DEM, the commonly used derived geomorphometric parameters include:",
      "opts": [
        "Slope, terrain curvature, and the topographic wetness index",
        "Salinity, water turbidity, and the marine productivity index",
        "Population, road traffic, and the built-up area index",
        "The temporal resolution of the satellite images available over the area"
      ],
      "c": 0,
      "e": "Slope, curvature (profile and planform), and TWI, derived from the DEM, are classic predictors of landslide susceptibility, often combined with lithology and land cover in statistical models."
    },
    {
      "uid": "en-17-067",
      "q": "The radar backscatter of bare soil is strongly influenced by its dielectric constant, which makes it possible to estimate:",
      "opts": [
        "The age of the soil, which strongly changes its surface color",
        "The soil surface temperature recorded precisely at the time of acquisition",
        "The precise mineralogical composition of the clay minerals present in the soil",
        "Volumetric soil moisture, since water raises the dielectric constant sharply"
      ],
      "c": 3,
      "e": "Liquid water has a high dielectric constant (~80) compared to dry minerals (~3-5); radar backscatter therefore increases with soil moisture, a principle exploited by SAR-derived soil moisture algorithms (e.g., Sentinel-1)."
    },
    {
      "uid": "en-17-068",
      "q": "The quality of an image's georeferencing, performed using ground control points (GCPs), is quantified by:",
      "opts": [
        "The total number of spectral bands available in the processed image",
        "The root mean square error on the control points",
        "The radiometric resolution of the sensor used during acquisition",
        "The revisit frequency of the satellite over the study area"
      ],
      "c": 1,
      "e": "The RMSE calculated on the GCP residuals after geometric transformation quantifies the registration accuracy; an RMSE of less than one pixel is generally targeted for high-quality georeferencing."
    },
    {
      "uid": "en-17-069",
      "q": "The integration of remote sensing data into an implicit 3D geological model mainly consists of:",
      "opts": [
        "Tie deep surfaces to contacts at the surface",
        "Measuring the density of deep layers (gravity, magnetism) from the color of the overlying ground",
        "Dating the units of the model (stages, eras) from the spectral response of their weathered surface",
        "Applying a realistic texture (orthophoto, shading) to the finished model to improve its appearance"
      ],
      "c": 0,
      "e": "Surface traces of contacts and faults (photo-interpretation, DEM) provide valuable geometric constraints for constraining the implicit interpolation of geological surfaces at depth (software such as Leapfrog, GeoModeller)."
    },
    {
      "uid": "en-17-070",
      "q": "Compared to conventional airborne LiDAR, drone-mounted (UAV) LiDAR generally offers:",
      "opts": [
        "Much greater spatial coverage per flight, at an equivalent cost",
        "Vegetation penetration that is strictly impossible, unlike airborne LiDAR",
        "An elevation resolution systematically lower than that of airborne LiDAR",
        "A higher point density, but more limited coverage per flight"
      ],
      "c": 3,
      "e": "Drone LiDAR flies lower and more slowly, which increases point density (several hundred to several thousand points/m²) and allows for greater flexibility, at the cost of reduced areal coverage per mission compared to a conventional airborne survey."
    }
  ],
  "4": [
    {
      "tid": 17,
      "lvl": 0,
      "idx": 25,
      "uid": "en-17-026",
      "q": "The PSInSAR (Persistent Scatterers InSAR) technique improves on standard InSAR by:",
      "opts": [
        "Substantially increasing the native spatial resolution offered by the radar sensor used",
        "Combining two optical images to measure surface mineral composition with centimeter precision",
        "Greatly reducing the computation time needed compared to a full conventional InSAR processing chain",
        "Exploiting points of permanent coherence to track deformation over long time series with millimeter precision"
      ],
      "c": 3,
      "e": "Persistent scatterers (metal corners, buildings, rocks) maintain their signal over time, enabling millimeter-scale deformation-rate monitoring over 10–20 years."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 28,
      "uid": "en-17-029",
      "q": "SAR polarimetry analysis (PolSAR) makes it possible to:",
      "opts": [
        "The temperatures associated with target colors",
        "Map surface temperature from the raw backscattered radar signal",
        "Scattering processes related to target properties",
        "Automatically fuse optical and radar images that were acquired separately over time"
      ],
      "c": 2,
      "e": "Polarimetric decomposition (Pauli, Freeman-Durden) distinguishes man-made targets (double-bounce) from forested areas (volume scattering) and smooth surfaces."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 30,
      "uid": "en-17-031",
      "q": "Deep learning (CNN) applied to remote sensing enables:",
      "opts": [
        "Learn complex features, with performance dependent on data and validation",
        "Read rock ages, with precision dependent on image color and brightness",
        "Correct atmospheric effects, with physics replaced by a fixed lookup table",
        "Learn features without examples, with performance independent of the data"
      ],
      "c": 0,
      "e": "A deep network is not invariably better than another classifier. Independent evaluation must suit the classes, sites and available data."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 32,
      "uid": "en-17-033",
      "q": "Absolute calibration of satellite sensors is critical because:",
      "opts": [
        "It makes the pixels smaller",
        "Geometric errors of a few pixels alter the wavelength recorded by the sensor",
        "Radiometric errors of a few percent can bias multi-temporal and multi-sensor comparisons",
        "Atmospheric effects of a few percent change the orbit and revisit time of the satellite"
      ],
      "c": 2,
      "e": "Comparisons between sensors (Landsat 7–8–9, Sentinel-2) require harmonized calibration (e.g., the Landsat-Sentinel harmonization protocol)."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 33,
      "uid": "en-17-034",
      "q": "Radiative transfer theory (RTM) is used in remote sensing to:",
      "opts": [
        "Radiation interactions with atmosphere and surface",
        "Precisely calculate satellite orbital parameters and viewing geometry",
        "Define the optimal spectral bands to include a priori when designing sensors",
        "Georeference radar images after their acquisition and initial processing"
      ],
      "c": 0,
      "e": "RTMs (MODTRAN, 6S, PROSAIL for vegetation) simulate satellite observations and allow model inversion to retrieve surface parameters."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 39,
      "uid": "en-17-040",
      "q": "Machine learning in automated geological mapping (e.g., USGS Earth MRI) uses:",
      "opts": [
        "Fixed rules written by a cartographer to color units by age",
        "Hand-drawn surveys scanned and assembled without prediction",
        "Models trained to classify terrain and estimate mineral potential",
        "Wave-propagation equations used to calculate layer depth"
      ],
      "c": 2,
      "e": "The Earth Mapping Resources Initiative (Earth MRI) combines hyperspectral, magnetic, geochemical, and LiDAR data with ML to map critical minerals in the USA."
    },
    {
      "uid": "en-17-071",
      "q": "The SBAS (Small Baseline Subset) method in multi-temporal InSAR differs from the classic PSInSAR approach in that it:",
      "opts": [
        "Using very stable point reflectors suited to urban areas with a high building density",
        "Exploits subsets of interferograms with small baselines, suited to areas of partial coherence",
        "Is systematically limited to a single pair of SAR images acquired on two dates",
        "Uses the backscattered amplitude of the sea surface, suited to monitoring oil slicks"
      ],
      "c": 1,
      "e": "SBAS combines interferograms with small baselines (spatial and temporal) to limit decorrelation, making it possible to monitor deformation over distributed surfaces and not only point scatterers as in classic PSInSAR."
    },
    {
      "uid": "en-17-072",
      "q": "The N-FINDR and Pixel Purity Index (PPI) algorithms, used in hyperspectral processing, aim to:",
      "opts": [
        "Automatically correct residual atmospheric effects across all spectral bands",
        "Precisely calculate the optimal radiometric resolution of the hyperspectral sensor used",
        "Reclassify all spectral bands in order of increasing wavelength",
        "Identify the \"purest\" pixels in the image, representing the endmember spectra"
      ],
      "c": 3,
      "e": "N-FINDR searches for the maximum-volume simplex in spectral space (its vertices corresponding to the endmembers), while PPI projects the spectra onto random vectors to identify extreme pixels, which are candidate endmembers."
    },
    {
      "uid": "en-17-073",
      "q": "Compared to classic convolutional neural networks (CNNs), Transformer-type architectures (e.g., Vision Transformer) applied to the semantic segmentation of satellite images offer the advantage of:",
      "opts": [
        "Capturing long-range spatial dependencies via self-attention, complementing local filters",
        "Processing each pixel independently via a fixed threshold, without spatial context",
        "Neighboring pixels compared by a fixed-size filter",
        "Images processed without training data"
      ],
      "c": 0,
      "e": "The self-attention mechanism of Transformers relates each portion of the image to the entire global context, unlike the local receptive field of convolutions, which improves the segmentation of extended structures."
    },
    {
      "uid": "en-17-074",
      "q": "Unlike a discrete-return (multi-echo) LiDAR, a full-waveform LiDAR system records:",
      "opts": [
        "The first and last returns of each pulse, to distinguish the top of the target from bare ground",
        "The color of the target in visible light, to produce a textured orthophotograph of the terrain",
        "The entire backscattered signal continuously, to characterize the complete vertical structure of the target",
        "A single average distance measurement integrated over the entire ground footprint of the beam"
      ],
      "c": 2,
      "e": "Full-waveform LiDAR samples the backscattered intensity continuously (often at the nanosecond scale), instead of detecting only a few discrete echoes, providing a finer description of vertical structure (canopy layers, complex understory)."
    },
    {
      "uid": "en-17-075",
      "q": "SAR tomography (TomoSAR) exploits multiple acquisitions with different baselines to:",
      "opts": [
        "Estimate the mineral composition of the soil within a radar resolution cell",
        "Reconstruct the vertical distribution of scatterers within a radar resolution cell",
        "Measure ground surface temperature from the phase of the radar signal",
        "Track the horizontal velocity of a glacier by correlating successive images"
      ],
      "c": 1,
      "e": "By combining multiple baselines, SAR tomography reconstructs a 3D reflectivity profile within a resolution cell, useful for example for estimating the vertical structure of the forest canopy."
    },
    {
      "uid": "en-17-076",
      "q": "Topographic correction (or illumination correction), applied to optical images acquired over rugged terrain, aims to:",
      "opts": [
        "Remove clouds and their shadows, linked to air humidity above the slopes",
        "Remove pixel position shifts linked to the rotation of the Earth",
        "Artificially improve the native radiometric resolution of the sensor used on site",
        "Remove reflectance variations caused by solar illumination of the slopes"
      ],
      "c": 3,
      "e": "On rugged terrain, two slopes of the same nature but with different orientations receive different solar illumination (topographic shading effect); models (e.g., C-correction, Minnaert) normalize this effect using a DEM to homogenize apparent reflectance between slopes."
    },
    {
      "uid": "en-17-077",
      "q": "In machine learning models applied to predictive geological mapping, uncertainty quantification (e.g., via probabilistic random forests or Bayesian approaches) mainly serves to:",
      "opts": [
        "Provide, in addition to the predicted class, a confidence measure guiding field validation",
        "Artificially improve the spatial resolution of the geological maps produced by the model",
        "Provide, in place of the predicted class, an elevation map guiding the flight",
        "Systematically reduce the overall error rate of the final model to zero"
      ],
      "c": 0,
      "e": "Uncertainty estimation (class probabilities, confidence intervals) makes it possible to distinguish well-constrained areas from ambiguous ones, directing field verification campaigns toward the least reliable sectors."
    },
    {
      "uid": "en-17-078",
      "q": "Digital soil mapping uses auxiliary variables derived from remote sensing and the DEM (spectral indices, slope, curvature) to:",
      "opts": [
        "Measure the exact chemistry of soils (elements, isotopes) via satellite images acquired without field data",
        "Measure bedrock depth via seismic waves emitted by the satellite",
        "Spatially predict soil properties (texture, organic matter) via statistical models calibrated with field data",
        "Analyze the chemical composition of soils via uncalibrated photographs"
      ],
      "c": 2,
      "e": "Digital soil mapping (SCORPAN approach) combines environmental covariates (remote sensing, DEM, climate) and field observation points in predictive models (kriging with external drift, random forest) to spatially map soil properties."
    },
    {
      "uid": "en-17-079",
      "q": "Monitoring permafrost degradation using multi-sensor remote sensing typically combines:",
      "opts": [
        "InSAR for settlement, optical imagery for vegetation, and DEMs for morphology",
        "Gravimetry for air ice content, sonar for vegetation, and GPS for temperature",
        "Magnetics for soil age, seismics for cloud cover, and tide gauges for morphology",
        "Radiocarbon for ground subsidence, palynology for relief, and varves for floods"
      ],
      "c": 0,
      "e": "Monitoring combines InSAR (subsidence linked to ground ice melt), optical time series (vegetation changes, thermokarst, thermokarst lakes), and multi-date DEMs (evolution of surface morphology)."
    },
    {
      "uid": "en-17-080",
      "q": "The Yamaguchi four-component polarimetric decomposition, which extends the Freeman-Durden decomposition, adds an additional scattering mechanism corresponding to:",
      "opts": [
        "Thermal emission radiated by heated artificial surfaces",
        "The pure specular reflection characteristic of perfectly calm water bodies",
        "Atmospheric absorption of the radar signal caused by water vapor",
        "Helix scattering, characteristic of urban areas with asymmetric reflection"
      ],
      "c": 3,
      "e": "Yamaguchi adds the \"helix\" component to the three Freeman-Durden mechanisms (surface, double-bounce, volume) to better model areas where azimuthal reflection symmetry does not hold, such as dense urban environments."
    }
  ]
};
