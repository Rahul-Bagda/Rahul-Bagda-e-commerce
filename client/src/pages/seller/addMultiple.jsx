import { useContext, useState } from "react";
import { AppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const AddMultiple = () => {
  const { axios } = useContext(AppContext);
  const [file, setFile] = useState(null);
  const [images, setImages] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      toast.error("Please select an Excel file.");
      return;
    }

    if (images.length === 0) {
      toast.error("Please select at least one image.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    for (let i = 0; i < images.length; i++) {
      formData.append("images", images[i]);
    }

    try {
      const { data } = await axios.post("/api/product/add-multiple", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success(data.message || "Products uploaded successfully.");
      setFile(null);
      setImages([]);
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Failed to upload products.");
    }
  };

  return (
    <div className="py-10 flex flex-col justify-between bg-white">
      <form onSubmit={handleSubmit} className="md:p-10 p-4 space-y-5 max-w-lg">
        <div>
          <p className="text-base font-medium">Upload Excel File</p>
          <input
            type="file"
            accept=".xlsx"
            onChange={(e) => setFile(e.target.files[0])}
            className="block mt-2"
          />
          {file && <p className="text-sm mt-1 text-gray-500">{file.name}</p>}
        </div>

        <div>
          <p className="text-base font-medium">Upload Product Images</p>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => setImages(Array.from(e.target.files))}
            className="block mt-2"
          />
          {images.length > 0 && (
            <p className="text-sm mt-1 text-gray-500">
              {images.length} image(s) selected
            </p>
          )}
        </div>

        <button
          type="submit"
          className="px-8 py-2.5 bg-indigo-500 text-white font-medium rounded"
        >
          Upload
        </button>
      </form>
    </div>
  );
};

export default AddMultiple;
