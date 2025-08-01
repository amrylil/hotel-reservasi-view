// src/pages/admin/RoomCRUD.jsx
import { useState, useEffect, useMemo } from "react";
import { Plus } from "lucide-react";
import {
  getRooms,
  createRoom,
  updateRoom,
  deleteRoom,
} from "../../services/roomService";
import { RoomFilter } from "../../components/admin/RoomFilter";
import { RoomTable } from "../../components/admin/RoomTable";
import { RoomModal } from "../../components/admin/RoomModal";

export default function RoomCRUD() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);
  const [filters, setFilters] = useState({
    searchTerm: "",
    filterType: "all",
    filterAvailability: "all",
  });

  useEffect(() => {
    const fetchRoomsData = async () => {
      try {
        setLoading(true);
        const data = await getRooms();
        setRooms(data);
      } catch (error) {
        console.error("Error fetching rooms:", error);
        setRooms([]);
      } finally {
        setLoading(false);
      }
    };
    fetchRoomsData();
  }, []);

  const handleSaveRoom = async (roomData) => {
    try {
      if (editingRoom) {
        const updated = await updateRoom(editingRoom._id, roomData);
        setRooms(rooms.map((r) => (r._id === editingRoom._id ? updated : r)));
      } else {
        const created = await createRoom(roomData);
        setRooms([...rooms, created]);
      }
      return true; // Indicate success
    } catch (error) {
      console.error("Error saving room:", error);
      alert("Failed to save room. Please try again.");
      return false; // Indicate failure
    }
  };

  const handleDeleteRoom = async (id) => {
    if (window.confirm("Are you sure you want to delete this room?")) {
      try {
        await deleteRoom(id);
        setRooms(rooms.filter((room) => room._id !== id));
      } catch (error) {
        console.error("Error deleting room:", error);
        alert("Failed to delete room. Please try again.");
      }
    }
  };

  const openModal = (room = null) => {
    setEditingRoom(room);
    setShowModal(true);
  };

  const closeModal = () => {
    setEditingRoom(null);
    setShowModal(false);
  };

  const filteredRooms = useMemo(() => {
    return rooms.filter((room) => {
      const { searchTerm, filterType, filterAvailability } = filters;
      const matchesSearch =
        room.room_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
        room.room_type.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = filterType === "all" || room.room_type === filterType;
      const matchesAvailability =
        filterAvailability === "all" ||
        (filterAvailability === "available" && room.availability) ||
        (filterAvailability === "unavailable" && !room.availability);
      return matchesSearch && matchesType && matchesAvailability;
    });
  }, [rooms, filters]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Room Management</h1>
          <p className="text-gray-600">Manage your hotel rooms</p>
        </div>
        <button
          onClick={() => openModal()}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Room
        </button>
      </div>

      <RoomFilter onFilterChange={setFilters} />

      <RoomTable
        rooms={filteredRooms}
        onEdit={openModal}
        onDelete={handleDeleteRoom}
      />

      {showModal && (
        <RoomModal
          isOpen={showModal}
          onClose={closeModal}
          onSave={handleSaveRoom}
          room={editingRoom}
        />
      )}
    </div>
  );
}
