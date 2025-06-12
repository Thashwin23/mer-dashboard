"use client";
import { uploadImages } from "@/app/helpers/UploadImages";
import { Upload, Modal } from "antd";
import { DirectInbox } from "iconsax-react";
import { useEffect, useState } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";

const { Dragger } = Upload;

const MenuUpload = ({ onboardingData, setOnboardingData }) => {
  console.log("onboardingData", onboardingData);
  const [loading, setLoading] = useState(false);
  const [fileList, setFileList] = useState([]);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);

  useEffect(() => {
    const initialFiles = (onboardingData?.menu || []).map((file, index) => ({
      uid: `${index}`,
      name: `menu-${index}`,
      status: "done",
      url: file,
      preview: file,
    }));
    setFileList(initialFiles);
  }, [onboardingData?.menu]);

  const handleChange = async (info) => {
    const newFiles = info.fileList.filter((file) => file.originFileObj);

    if (newFiles.length === 0) return;

    const filesToUpload = newFiles.map((f) => f.originFileObj);
    setLoading(true);
    const uploadedUrls = await uploadImages(filesToUpload);
    setLoading(false);

    const newFileItems = uploadedUrls.map((url, index) => ({
      uid: `${Date.now()}-${index}`,
      name: `image-${index}`,
      status: "done",
      url,
      preview: url,
    }));

    const updatedFileList = [...fileList, ...newFileItems];
    setFileList(updatedFileList);

    setOnboardingData((prev) => ({
      ...prev,
      menu: updatedFileList.map((f) => f.url),
    }));
  };

  const handleRemove = (file) => {
    const updated = fileList.filter((f) => f.uid !== file.uid);
    setFileList(updated);
    setOnboardingData((prev) => ({
      ...prev,
      menu: updated.map((f) => f.preview || f.url),
    }));
  };

  const onDragEnd = (result) => {
    if (!result.destination) return;

    const reordered = Array.from(fileList);
    const [removed] = reordered.splice(result.source.index, 1);
    reordered.splice(result.destination.index, 0, removed);

    setFileList(reordered);
    setOnboardingData((prev) => ({
      ...prev,
      menu: reordered.map((f) => f.url),
    }));
  };

  return (
    <div className="space-y-4">
      <Dragger
        accept="image/*,.pdf"
        multiple
        beforeUpload={() => false}
        fileList={fileList}
        onChange={handleChange}
        onRemove={handleRemove}
        showUploadList={false}
        className="!p-0 !border-dashed !rounded-xl !overflow-hidden"
      >
        <div
          className={`w-full h-full text-center flex justify-center items-center flex-col p-6 ${
            loading
              ? "animate-pulse bg-gray-300 cursor-not-allowed text-gray-400"
              : "text-gray-500"
          }`}
        >
          <DirectInbox size={30} className="flex-shrink-0" />
          <div>
            Drag & drop or <span className="underline">choose a file</span>
          </div>
        </div>
      </Dragger>

      {/* Drag and Drop Grid */}
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="menu-grid" direction="horizontal">
          {(provided) => (
            <div
              className="grid grid-cols-3 gap-4"
              ref={provided.innerRef}
              {...provided.droppableProps}
            >
              {fileList.map((file, index) => (
                <Draggable key={file.uid} draggableId={file.uid} index={index}>
                  {(provided) => (
                    <div
                      className="relative w-full aspect-[3/4] bg-gray-100 rounded-xl overflow-hidden cursor-pointer"
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      onClick={() => {
                        setPreviewImage(file.url || file.preview);
                        setPreviewVisible(true);
                      }}
                    >
                      <img
                        src={file.preview || file.url || file}
                        alt="menu"
                        className="object-cover w-full h-full"
                      />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemove(file);
                        }}
                        className="absolute top-1 left-1 bg-red-500 text-white rounded-full w-6 h-6 text-sm flex items-center justify-center"
                      >
                        −
                      </button>
                      <div className="absolute bottom-1 right-1 bg-white rounded-full w-5 h-5 flex items-center justify-center border">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-3 h-3 text-gray-500"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15.232 5.232l3.536 3.536M9 13h3l9-9a2.121 2.121 0 00-3-3l-9 9v3z"
                          />
                        </svg>
                      </div>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

      {/* Image Preview Modal */}
      <Modal
        open={previewVisible}
        footer={null}
        onCancel={() => setPreviewVisible(false)}
      >
        <img
          alt="Preview"
          style={{ width: "100%", height: "60%" }}
          src={previewImage}
        />
      </Modal>
    </div>
  );
};

export default MenuUpload;
