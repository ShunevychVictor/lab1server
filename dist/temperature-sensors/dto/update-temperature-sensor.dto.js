"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateTemperatureSensorDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_temperature_sensor_dto_1 = require("./create-temperature-sensor.dto");
class UpdateTemperatureSensorDto extends (0, mapped_types_1.PartialType)(create_temperature_sensor_dto_1.CreateTemperatureSensorDto) {
}
exports.UpdateTemperatureSensorDto = UpdateTemperatureSensorDto;
//# sourceMappingURL=update-temperature-sensor.dto.js.map