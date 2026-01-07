// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract TVTracker {
    enum Status { InFactory, InTransit, Damaged, Delivered }

    struct Shipment {
        string tvId;
        address currentHolder;
        Status status;
        uint256 timestamp;
    }

    mapping(string => Shipment) public shipments;

    // 1. Factory initializes the TV record
    function startShipment(string memory _tvId) public {
        shipments[_tvId] = Shipment(_tvId, msg.sender, Status.InFactory, block.timestamp);
    }

    // 2. Driver or Warehouse scans to accept responsibility
    function acceptCustody(string memory _tvId) public {
        require(shipments[_tvId].status != Status.Damaged, "Cannot accept: TV is already marked damaged.");
        shipments[_tvId].currentHolder = msg.sender;
        shipments[_tvId].status = Status.InTransit;
        shipments[_tvId].timestamp = block.timestamp;
    }

    // 3. If a manager sees a dent, they hit this to "lock" the blame
    function reportDamage(string memory _tvId) public {
        shipments[_tvId].status = Status.Damaged;
        shipments[_tvId].timestamp = block.timestamp;
    }
}