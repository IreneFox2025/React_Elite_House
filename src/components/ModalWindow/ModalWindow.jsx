import Modal from "react-modal";
import "./ModalWindow.css";

Modal.setAppElement("#root");

const ModalWindow = ({ isModalOpen, closeModal, translations, theme }) => {
  const getSubmitData = (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);

    const data = {
      username: formData.get("username"),
      email: formData.get("email"),
      phone: formData.get("phone"),
    };

    console.log(data);
  };

  return (
    <div>
      <Modal
        isOpen={isModalOpen}
        onRequestClose={closeModal}
        className={`modal_content ${theme}`}
        overlayClassName="modal_overlay"
        bodyOpenClassName="modal-open"
      >
        <button className="modal_close" onClick={closeModal}>
          ×
        </button>

        <form className="popup_inp_wrapper" onSubmit={getSubmitData}>
          <h2 id="popup_title">{translations.popupTitle}</h2>
          <input
            className="popup_input"
            type="text"
            name="username"
            placeholder={translations.popupName}
            required
          />
          <input
            className="popup_input"
            type="email"
            name="email"
            placeholder={translations.popupEmail}
          />
          <input
            className="popup_input"
            type="tel"
            name="phone"
            placeholder={translations.popupPhone}
            required
          />

          <button id="send_btn_popup" type="submit">
            {translations.popupSend}
          </button>
        </form>
      </Modal>
    </div>
  );
};

export default ModalWindow;
