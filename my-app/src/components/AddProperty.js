import React, { useState } from 'react';
import './AddProperty.css';

const AddProperty = ({ onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    property_type: 'rent',
    category: 'apartment',
    division: '',
    district: '',
    upazila: '',
    area: '',
    address: '',
    bedrooms: '',
    bathrooms: '',
    area_size: '',
    furnished: 'unfurnished'
  });
  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // All 8 Divisions of Bangladesh
  const divisions = [
    'Dhaka', 'Chittagong', 'Rajshahi', 'Khulna', 
    'Barisal', 'Sylhet', 'Rangpur', 'Mymensingh'
  ];

  // Districts by Division (Complete)
  const districtsByDivision = {
    'Dhaka': ['Dhaka', 'Gazipur', 'Narayanganj', 'Tangail', 'Kishoreganj', 'Manikganj', 'Munshiganj', 'Narsingdi', 'Gopalganj', 'Madaripur', 'Rajbari', 'Shariatpur', 'Faridpur'],
    'Chittagong': ['Chattogram', "Cox's Bazar", 'Comilla', 'Feni', 'Brahmanbaria', 'Rangamati', 'Khagrachari', 'Bandarban', 'Lakshmipur', 'Noakhali', 'Chandpur'],
    'Rajshahi': ['Rajshahi', 'Bogra', 'Natore', 'Pabna', 'Sirajganj', 'Joypurhat', 'Chapai Nawabganj', 'Naogaon'],
    'Khulna': ['Khulna', 'Jessore', 'Jhenaidah', 'Satkhira', 'Bagerhat', 'Kushtia', 'Chuadanga', 'Magura', 'Narail', 'Meherpur'],
    'Barisal': ['Barishal', 'Bhola', 'Patuakhali', 'Barguna', 'Jhalokati', 'Pirojpur'],
    'Sylhet': ['Sylhet', 'Moulvibazar', 'Habiganj', 'Sunamganj'],
    'Rangpur': ['Rangpur', 'Dinajpur', 'Nilphamari', 'Kurigram', 'Lalmonirhat', 'Thakurgaon', 'Panchagarh'],
    'Mymensingh': ['Mymensingh', 'Jamalpur', 'Netrokona', 'Sherpur']
  };

  // Upazilas by District (Complete including Pabna and Rajshahi)
  const upazilasByDistrict = {
    // Dhaka Division
    'Dhaka': ['Dhaka Sadar', 'Uttara', 'Gulshan', 'Banani', 'Mohammadpur', 'Mirpur', 'Dhanmondi', 'Motijheel', 'Ramna', 'Tejgaon', 'Shahbag', 'Jatrabari', 'Demra', 'Kadamtali', 'Kamrangirchar', 'Lalbagh', 'Hazaribagh'],
    'Gazipur': ['Gazipur Sadar', 'Tongi', 'Kaliakoir', 'Kaliganj', 'Sreepur', 'Kapasia'],
    'Narayanganj': ['Narayanganj Sadar', 'Bandar', 'Rupganj', 'Sonargaon', 'Araihazar', 'Siddhirganj'],
    
    // Rajshahi Division - Including Pabna
    'Rajshahi': ['Rajshahi Sadar', 'Boalia', 'Motihar', 'Shah Makhdum', 'Puthia', 'Charghat', 'Bagha', 'Bagmara', 'Durgapur', 'Godagari', 'Mohanpur', 'Tanore'],
    'Bogra': ['Bogra Sadar', 'Adamdighi', 'Dhunot', 'Dhupchanchia', 'Gabtali', 'Kahaloo', 'Nandigram', 'Sariakandi', 'Shibganj', 'Sonatala'],
    'Natore': ['Natore Sadar', 'Bagatipara', 'Baraigram', 'Gurudaspur', 'Lalpur', 'Naldanga', 'Singra'],
    'Pabna': ['Pabna Sadar', 'Ataikula', 'Atgharia', 'Bera', 'Bhangura', 'Chatmohar', 'Faridpur', 'Ishwardi', 'Santhia', 'Sujanagar', 'Aminpur'],
    'Sirajganj': ['Sirajganj Sadar', 'Belkuchi', 'Chauhali', 'Kazipur', 'Raiganj', 'Shahjadpur', 'Tarash', 'Ullahpara'],
    'Joypurhat': ['Joypurhat Sadar', 'Akkelpur', 'Khetlal', 'Kalai', 'Panchbibi'],
    'Chapai Nawabganj': ['Chapai Nawabganj Sadar', 'Bholahat', 'Gomastapur', 'Nachole', 'Shibganj'],
    'Naogaon': ['Naogaon Sadar', 'Atrai', 'Badalgachhi', 'Dhamoirhat', 'Manda', 'Mahadevpur', 'Niamatpur', 'Patnitala', 'Porsha', 'Raninagar', 'Sapahar'],
    
    // Chittagong Division
    'Chattogram': ['Chattogram Sadar', 'Pahartali', 'Panchlaish', 'Double Mooring', 'Kotwali', 'Halishahar', 'Bayazid', 'Khulshi', 'Akbarshah', 'Bakalia', 'Chandgaon', 'Fatikchhari', 'Hathazari', 'Lohagara', 'Mirsharai', 'Patia', 'Rangunia', 'Raozan', 'Sandwip', 'Satkania', 'Sitakunda'],
    "Cox's Bazar": ["Cox's Bazar Sadar", 'Ramu', 'Ukhia', 'Teknaf', 'Chakaria', 'Maheshkhali', 'Kutubdia', 'Pekua', 'Eidgaon'],
    'Comilla': ['Comilla Sadar', 'Barura', 'Brahmanpara', 'Burichang', 'Chandina', 'Chauddagram', 'Daudkandi', 'Debidwar', 'Homna', 'Laksam', 'Monohorgonj', 'Meghna', 'Muradnagar', 'Nangalkot', 'Titas'],
    
    // Khulna Division
    'Khulna': ['Khulna Sadar', 'Sonadanga', 'Khalishpur', 'Daulatpur', 'Harintana', 'Rupsha', 'Dighalia', 'Paikgachha', 'Batiaghata', 'Dumuria', 'Terokhada', 'Koyra'],
    'Jessore': ['Jessore Sadar', 'Abhaynagar', 'Bagherpara', 'Chaugachha', 'Jhikargachha', 'Keshabpur', 'Manirampur', 'Sharsha'],
    
    // Sylhet Division
    'Sylhet': ['Sylhet Sadar', 'Dakshin Surma', 'Golapganj', 'Gowainghat', 'Jaintiapur', 'Kanaighat', 'Kompaniganj', 'Zakiganj', 'Beanibazar', 'Bishwanath', 'Fenchuganj', 'Balaganj', 'Osmaninagar'],
    
    // Barisal Division
    'Barishal': ['Barishal Sadar', 'Agailjhara', 'Babuganj', 'Bakerganj', 'Banaripara', 'Gaurnadi', 'Hizla', 'Mehendiganj', 'Muladi', 'Wazirpur'],
    
    // Rangpur Division
    'Rangpur': ['Rangpur Sadar', 'Badarganj', 'Gangachara', 'Kaunia', 'Mithapukur', 'Pirgachha', 'Pirganj', 'Taraganj'],
    
    // Mymensingh Division
    'Mymensingh': ['Mymensingh Sadar', 'Bhaluka', 'Fulbaria', 'Gaffargaon', 'Gauripur', 'Haluaghat', 'Ishwarganj', 'Muktagacha', 'Nandail', 'Phulpur', 'Trishal', 'Tarakanda']
  };

  // Areas by Upazila (Complete)
  const areasByUpazila = {
    // Dhaka Areas
    'Dhaka Sadar': ['Dhanmondi', 'Gulshan', 'Banani', 'Uttara', 'Mirpur', 'Mohammadpur', 'Old Dhaka', 'Jatrabari', 'Malibagh', 'Shahbag', 'Ramna', 'Motijheel', 'Paltan', 'Kakrail', 'Farmgate', 'Bijoy Sarani', 'Kawran Bazar', 'Tejgaon', 'Hatirjheel', 'Rampura', 'Badda', 'Khilgaon'],
    'Uttara': ['Sector 1', 'Sector 2', 'Sector 3', 'Sector 4', 'Sector 5', 'Sector 6', 'Sector 7', 'Sector 8', 'Sector 9', 'Sector 10', 'Sector 11', 'Sector 12', 'Sector 13', 'Sector 14', 'Uttara Model Town'],
    'Gulshan': ['Gulshan 1', 'Gulshan 2', 'Gulshan Avenue', 'Gulshan Lake Drive', 'Gulshan Circle 1', 'Gulshan Circle 2'],
    'Banani': ['Banani DOHS', 'Banani Block A', 'Banani Block B', 'Banani Block C', 'Banani Block D', 'Banani Block E', 'Banani Block F'],
    'Mirpur': ['Mirpur 1', 'Mirpur 2', 'Mirpur 6', 'Mirpur 7', 'Mirpur 10', 'Mirpur 11', 'Mirpur 12', 'Mirpur 13', 'Mirpur 14', 'Pallabi', 'Kafrul', 'Shewrapara'],
    'Dhanmondi': ['Dhanmondi 1', 'Dhanmondi 2', 'Dhanmondi 3', 'Dhanmondi 4', 'Dhanmondi 5', 'Dhanmondi 6', 'Dhanmondi 7', 'Dhanmondi 8', 'Dhanmondi 9', 'Dhanmondi 10', 'Dhanmondi Lake Area'],
    
    // Rajshahi Areas
    'Rajshahi Sadar': ['Boalia', 'Motihar', 'Shaheb Bazar', 'Laxmipur', 'Kazla', 'Binodpur', 'Sapura', 'Padma Residential Area', 'Uposhohor', 'Talaimari', 'Rajpara', 'Chandrima', 'Ghoramara', 'Kashiadanga'],
    'Boalia': ['Boalia Bazar', 'Jugipara', 'Sahid Baki Road', 'Meherchandi', 'Shalbagan', 'Sapura', 'Kazla'],
    'Motihar': ['Motihar Residential Area', 'University of Rajshahi', 'Varendra University', 'Rajshahi Cantonment'],
    
    // Pabna Areas
'Pabna Sadar': [
        'Pabna Pouroshova', 'Gobindanagar', 'Malanchi', 'Radhanagar', 'Sathia', 
        'Dogachi', 'Kalerhat', 'Ichhamati', 'Charpara', 'Bharara', 'Kashinathpur', 
        'Dhapari', 'Hamtapur', 'Madhpur', 'Puranpur', 'Shalgaria', 'Belepukur', 
        'Bharara Bazar', 'Hamtapur Bazar', 'Kalerhat Bazar', 'Radhanagar Bazar'
      ],
      'Ishwardi': [
        'Ishwardi Bazar', 'Pakshi', 'Sahapur', 'Lakshmikunda', 'Muladuli', 
        'Dashuria', 'Salimpur', 'Ishwardi EPZ', 'Ruppur', 'Bheramara Road', 
        'Pakshi Bazar', 'Dhopakandi', 'Ishwardi Railway Station', 'Sahapur Bazar'
      ],
      'Bera': [
        'Bera Bazar', 'Kashinathpur', 'Puraton Pabna', 'Nakalia', 'Dhapari', 
        'Jatsakhini', 'Halta', 'Bera Pouroshova', 'Shahapur', 'Chandpur', 
        'Bera Bridge', 'Nakalia Bazar', 'Jatsakhini Bazar'
      ],
      'Chatmohar': [
        'Chatmohar Bazar', 'Chhatian', 'Bharara', 'Kalianpur', 'Tantikata', 
        'Haripur', 'Mulgram', 'Chatmohar Pouroshova', 'Fatehpur', 'Dhapari', 
        'Chatmohar College Road', 'Haripur Bazar'
      ],
      'Sujanagar': [
        'Sujanagar Bazar', 'Bilchalan', 'Ahamadpur', 'Dulai', 'Tantibanda', 
        'Shahapur', 'Raninagar', 'Sujanagar Pouroshova', 'Chatinador', 
        'Masumabad', 'Bilchalan Bazar', 'Dulai Bazar'
      ],
      'Atgharia': [
        'Atgharia Bazar', 'Debottar', 'Fardipur', 'Lakshmipur', 'Majpara', 
        'Atgharia Pouroshova', 'Ekdanta', 'Chandba', 'Debottar Bazar'
      ],
      'Bhangura': [
        'Bhangura Bazar', 'Dilpashar', 'Khanjanpur', 'Narayanpur', 'Uttar Gram', 
        'Bhangura Pouroshova', 'Khanjanpur Bazar', 'Narayanpur Bazar'
      ],
      'Faridpur': [
        'Faridpur Bazar', 'Banwarinagar', 'Bridhogram', 'Demra', 'Hadol', 
        'Faridpur Pouroshova', 'Banwarinagar Bazar', 'Hadol Bazar'
      ],
      'Santhia': [
        'Santhia Bazar', 'Ataikula', 'Balikuchi', 'Dhopapara', 'Karimpur', 
        'Santhia Pouroshova', 'Ataikula Bazar', 'Karimpur Bazar'
      ],
      'Aminpur': [
        'Aminpur Bazar', 'Bamondanga', 'Bharara', 'Gohala', 'Paratola', 
        'Aminpur Pouroshova', 'Bamondanga Bazar', 'Paratola Bazar'
      ],
    
    // Bogra Areas
    'Bogra Sadar': ['Bogra Bazar', 'Satmatha', 'Shajahanpur', 'Gokul', 'Sekher Bazar', 'Bogra Cantonment', 'Shambhuganj', 'Sariakandi'],
    
    // Natore Areas
    'Natore Sadar': ['Natore Bazar', 'Laxmipur Kholabaria', 'Madhnagar', 'Bilmaria', 'Khalishakul', 'Kashiadanga', 'Harishpur'],
    
    // Khulna Areas
    'Khulna Sadar': ['Sonadanga', 'Khalishpur', 'Daulatpur', 'Shiromoni', 'Boyra', 'Moylapota', 'Nirala', 'Shantidham', 'Fulbarigate', 'KDA Avenue'],
    
    // Chittagong Areas
    'Chattogram Sadar': ['Agrabad', 'GEC', 'Jamal Khan', 'Nasirabad', 'Oxygen', 'Probortak Circle', 'Bahaddarhat', 'Chawkbazar', 'Anderkilla', "Foy's Lake", 'Khulshi', 'Pahartali', 'Halishahar'],
    'Agrabad': ['Agrabad Access Road', 'Agrabad C&F Area', 'Agrabad Commercial Area', 'Agrabad Residential Area', 'Sheikh Mujib Road'],
    
    // Sylhet Areas
    'Sylhet Sadar': ['Shahjalal Upashahar', 'Mirabazar', 'Zindabazar', 'Amberkhana', 'Kazirbazar', 'Bandarbazar', 'Kumarpara', 'Subidbazar', 'Tilagor', 'Lamabazar'],
    
    // Barisal Areas
    'Barishal Sadar': ['Barisal Bazar', 'Banglabazar', 'Kawnia', 'Rupatoli', 'Bottola', 'Chowmatha', 'Gournadi', 'Satla'],
    
    // Rangpur Areas
    'Rangpur Sadar': ['Rangpur Bazar', 'Burirhat', 'Lalkuthi', 'Bypass Mor', 'Kutkibari', 'Shalbon', 'Pirgacha'],
    
    // Mymensingh Areas
    'Mymensingh Sadar': ['Mymensingh Bazar', 'Shambhuganj', 'Bilepar', 'Dak Bungalow', 'Maskanda', 'Kewatkhali', 'Shombhuganj']
  };

  const categories = ['apartment', 'house', 'villa', 'office', 'shop', 'land'];
  const furnishedOptions = ['furnished', 'semi_furnished', 'unfurnished'];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleDivisionChange = (e) => {
    const division = e.target.value;
    setFormData({
      ...formData,
      division: division,
      district: '',
      upazila: '',
      area: ''
    });
  };

  const handleDistrictChange = (e) => {
    const district = e.target.value;
    setFormData({
      ...formData,
      district: district,
      upazila: '',
      area: ''
    });
  };

  const handleUpazilaChange = (e) => {
    const upazila = e.target.value;
    setFormData({
      ...formData,
      upazila: upazila,
      area: ''
    });
  };

  // Image handling functions
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 10) {
      setError('You can upload maximum 10 images');
      return;
    }

    const validFiles = files.filter(file => file.size <= 5 * 1024 * 1024);
    if (validFiles.length !== files.length) {
      setError('Some images exceed 5MB limit');
      return;
    }

    setImages(validFiles);
    const previews = validFiles.map(file => URL.createObjectURL(file));
    setImagePreviews(previews);
    setError('');
  };

  const removeImage = (index) => {
    const newImages = [...images];
    const newPreviews = [...imagePreviews];
    URL.revokeObjectURL(newPreviews[index]);
    newImages.splice(index, 1);
    newPreviews.splice(index, 1);
    setImages(newImages);
    setImagePreviews(newPreviews);
  };

  const convertImagesToBase64 = async () => {
    const base64Images = [];
    for (const image of images) {
      const base64 = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.readAsDataURL(image);
      });
      base64Images.push(base64);
    }
    return base64Images;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    const token = localStorage.getItem('token');
    if (!token) {
      setError('Please login first');
      setLoading(false);
      return;
    }

    if (!formData.title || !formData.description || !formData.price) {
      setError('Please fill all required fields');
      setLoading(false);
      return;
    }

    try {
      const base64Images = await convertImagesToBase64();
      
      const propertyData = {
        title: formData.title,
        description: formData.description,
        price: parseFloat(formData.price),
        property_type: formData.property_type,
        category: formData.category,
        division: formData.division,
        district: formData.district,
        upazila: formData.upazila,
        area: formData.area,
        address: formData.address,
        bedrooms: parseInt(formData.bedrooms) || 0,
        bathrooms: parseInt(formData.bathrooms) || 0,
        area_size: parseInt(formData.area_size) || 0,
        furnished: formData.furnished,
        images: base64Images
      };

      const response = await fetch('http://localhost:8080/api/properties/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(propertyData)
      });
      
      const data = await response.json();
      
      if (response.status === 201) {
        setSuccess('✅ Property added successfully! Waiting for admin approval.');
        setTimeout(() => {
          onClose();
          window.location.reload();
        }, 2000);
      } else if (response.status === 401) {
        setError('Session expired. Please login again.');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setTimeout(() => window.location.reload(), 2000);
      } else {
        setError(data.error || 'Failed to add property');
      }
    } catch (err) {
      setError('Network error. Make sure backend is running on port 8080');
    }
    
    setLoading(false);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content property-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        
        <div className="modal-header">
          <h2>Add Your Property</h2>
          <p>List your property for rent or sale</p>
        </div>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <div className="modal-body">
          <form onSubmit={handleSubmit}>
            {/* Image Upload Section */}
            <div className="form-group image-upload-section">
              <label>Property Images (Max 10)</label>
              <div className="image-upload-area">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageChange}
                  className="image-input"
                  id="imageInput"
                />
                <label htmlFor="imageInput" className="image-upload-label">
                  <span className="upload-icon">📸</span>
                  <span>Click or drag to upload images</span>
                  <span className="upload-hint">PNG, JPG up to 5MB each</span>
                </label>
              </div>
              
              {imagePreviews.length > 0 && (
                <div className="image-previews">
                  {imagePreviews.map((preview, index) => (
                    <div key={index} className="image-preview-item">
                      <img src={preview} alt={`Preview ${index + 1}`} />
                      <button 
                        type="button" 
                        className="remove-image-btn"
                        onClick={() => removeImage(index)}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
              <p className="image-count">{images.length}/10 images selected</p>
            </div>

            {/* Basic Information */}
            <div className="form-row">
              <div className="form-group">
                <label>Property Title *</label>
                <input type="text" name="title" value={formData.title} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Price (BDT) *</label>
                <input type="number" name="price" value={formData.price} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-group">
              <label>Description *</label>
              <textarea name="description" rows="4" value={formData.description} onChange={handleChange} required />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Property Type *</label>
                <select name="property_type" value={formData.property_type} onChange={handleChange}>
                  <option value="rent">For Rent</option>
                  <option value="sale">For Sale</option>
                </select>
              </div>
              <div className="form-group">
                <label>Category *</label>
                <select name="category" value={formData.category} onChange={handleChange}>
                  {categories.map(cat => <option key={cat} value={cat}>{cat.toUpperCase()}</option>)}
                </select>
              </div>
            </div>

            {/* Location Information */}
            <div className="form-row">
              <div className="form-group">
                <label>Division *</label>
                <select name="division" value={formData.division} onChange={handleDivisionChange} required>
                  <option value="">Select Division</option>
                  {divisions.map(div => <option key={div} value={div}>{div}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>District *</label>
                <select 
                  name="district" 
                  value={formData.district} 
                  onChange={handleDistrictChange} 
                  required 
                  disabled={!formData.division}
                >
                  <option value="">Select District</option>
                  {formData.division && districtsByDivision[formData.division]?.map(dist => (
                    <option key={dist} value={dist}>{dist}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Upazila / Thana *</label>
                <select 
                  name="upazila" 
                  value={formData.upazila} 
                  onChange={handleUpazilaChange} 
                  required 
                  disabled={!formData.district}
                >
                  <option value="">Select Upazila/Thana</option>
                  {formData.district && upazilasByDistrict[formData.district]?.map(up => (
                    <option key={up} value={up}>{up}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Area / Mohalla *</label>
                <select 
                  name="area" 
                  value={formData.area} 
                  onChange={handleChange} 
                  required 
                  disabled={!formData.upazila}
                >
                  <option value="">Select Area</option>
                  {formData.upazila && areasByUpazila[formData.upazila]?.map(ar => (
                    <option key={ar} value={ar}>{ar}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Full Address</label>
              <input type="text" name="address" value={formData.address} onChange={handleChange} />
            </div>

            {/* Property Details */}
            <div className="form-row">
              <div className="form-group">
                <label>Bedrooms</label>
                <input type="number" name="bedrooms" value={formData.bedrooms} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Bathrooms</label>
                <input type="number" name="bathrooms" value={formData.bathrooms} onChange={handleChange} />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Area Size (sqft)</label>
                <input type="number" name="area_size" value={formData.area_size} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Furnished Status</label>
                <select name="furnished" value={formData.furnished} onChange={handleChange}>
                  {furnishedOptions.map(opt => <option key={opt} value={opt}>{opt.replace('_', ' ').toUpperCase()}</option>)}
                </select>
              </div>
            </div>

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'Adding Property...' : 'Add Property'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddProperty;