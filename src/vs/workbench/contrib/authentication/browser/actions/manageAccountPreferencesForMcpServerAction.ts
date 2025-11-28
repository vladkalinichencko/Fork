/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { localize2 } from '../../../../../nls.js';
import { Action2 } from '../../../../../platform/actions/common/actions.js';
import { ServicesAccessor } from '../../../../../platform/instantiation/common/instantiation.js';

export class ManageAccountPreferencesForMcpServerAction extends Action2 {
	constructor() {
		super({
			id: '_manageAccountPreferencesForMcpServer',
			title: localize2('manageAccountPreferenceForMcpServer', "Manage MCP Server Account Preferences"),
			category: localize2('accounts', "Accounts"),
			f1: false,
			menu: []
		});
	}

	override run(accessor: ServicesAccessor): Promise<void> {
		return Promise.resolve();
	}
}
